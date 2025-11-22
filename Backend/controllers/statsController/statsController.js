// Backend/controllers/statsController.js
const axios = require('axios');
const mongoose = require('mongoose');
const MoodEntry = require('../../models/MoodEntry');
const Journal = require('../../models/Journal');

const {
  wordFrequency,
  countsFromArray,
  countsToSortedArray,
  makeChartPayloadFromCountsArray
} = require('../../utils/statsUtils');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8005';

function parseRange(startDateStr, endDateStr, timeframe = '30d') {
  let end = endDateStr ? new Date(endDateStr) : new Date();
  let start;
  if (startDateStr) {
    start = new Date(startDateStr);
  } else {
    const match = ('' + timeframe).match(/^(\d+)\s*d$/);
    if (match) {
      const days = parseInt(match[1], 10);
      start = new Date(end.getTime() - days * 24 * 3600 * 1000);
    } else {
      start = new Date(end.getTime() - 30 * 24 * 3600 * 1000);
    }
  }
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

function dateFormatForGroup(groupBy) {
  return groupBy === 'month' ? '%Y-%m' : '%Y-%m-%d';
}

async function callAIAnalyze(endpoint, payload) {
  try {
    const url = `${AI_URL}${endpoint}`;
    const resp = await axios.post(url, payload, { timeout: 20000 });
    return resp.data;
  } catch (err) {
    console.warn('AI call failed:', err.message || err);
    return null;
  }
}

async function aggregatePrimaryMood(match) {
  return MoodEntry.aggregate([
    { $match: match },
    { $group: { _id: '$primaryMood', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
}

async function aggregateAvgIntensity(match) {
  return MoodEntry.aggregate([
    { $match: match },
    { $group: { _id: '$primaryMood', avgIntensity: { $avg: '$intensity' }, count: { $sum: 1 } } },
    { $sort: { avgIntensity: -1 } }
  ]);
}

async function aggregateMoodTrend(match, dateFormat) {
  return MoodEntry.aggregate([
    { $match: match },
    {
      $group: {
        _id: { $dateToString: { format: dateFormat, date: '$timestamp' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);
}

async function aggregateJournalsTrend(match, dateFormat) {
  return Journal.aggregate([
    { $match: match },
    {
      $group: {
        _id: { $dateToString: { format: dateFormat, date: '$timestamp' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);
}

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id); // ✅ FIXED

    const {
      startDate,
      endDate,
      timeframe = '30d',
      includeAI = 'false',
      groupBy = 'day',
      topN = '10'
    } = req.query;

    const { start, end } = parseRange(startDate, endDate, timeframe);
    const dateFormat = dateFormatForGroup(groupBy);
    const topNnum = parseInt(topN, 10) || 10;
    const includeAIflag = ('' + includeAI).toLowerCase() === 'true';

    const moodMatch = { user: userId, timestamp: { $gte: start, $lte: end } };
    const journalMatch = { userId: userId, timestamp: { $gte: start, $lte: end } };

    const [
      primaryMoodAgg,
      intensityAgg,
      moodTrendAgg,
      subMoodAgg,
      moodsList,
      journalsList,
      journalsTrendAgg
    ] = await Promise.all([
      aggregatePrimaryMood(moodMatch),
      aggregateAvgIntensity(moodMatch),
      aggregateMoodTrend(moodMatch, dateFormat),
      MoodEntry.aggregate([
        { $match: moodMatch },
        { $group: { _id: '$subMood', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: topNnum }
      ]),
      MoodEntry.find(moodMatch)
        .select('primaryMood subMood intensity description timestamp')
        .lean(),
      Journal.find(journalMatch)
        .select('moods text timestamp')
        .lean(),
      aggregateJournalsTrend(journalMatch, dateFormat)
    ]);

    const totalMoodEntries = moodsList.length;
    const totalJournals = journalsList.length;

    const primaryCounts = primaryMoodAgg.map(x => ({ label: x._id || 'Unknown', count: x.count }));
    const primaryChart = makeChartPayloadFromCountsArray(primaryCounts);

    const intensityByMood = intensityAgg.map(x => ({
      primaryMood: x._id,
      avgIntensity: +(x.avgIntensity || 0).toFixed(2),
      count: x.count
    }));

    const topSubMoods = subMoodAgg.map(x => ({ subMood: x._id || 'Unknown', count: x.count }));

    const moodTrend = moodTrendAgg.map(x => ({ date: x._id, count: x.count }));
    const moodTrendChart = {
      labels: moodTrend.map(x => x.date),
      datasets: [{ label: 'Mood entries', data: moodTrend.map(x => x.count) }]
    };

    const journalsTrend = journalsTrendAgg.map(x => ({ date: x._id, count: x.count }));
    const journalsTrendChart = {
      labels: journalsTrend.map(x => x.date),
      datasets: [{ label: 'Journal entries', data: journalsTrend.map(x => x.count) }]
    };

    const allJournalText = journalsList.map(j => j.text || '').join(' ');
    const topWords = wordFrequency(allJournalText, topNnum);

    let aiStats = { moods: null, journals: null };

    if (includeAIflag) {
      const moodsPayload = moodsList.map(m => ({
        primaryMood: m.primaryMood,
        subMood: m.subMood,
        intensity: m.intensity,
        description: m.description
      }));

      const journalsPayload = journalsList.map(j => ({
        moods: j.moods || [],
        text: j.text || ''
      }));

      const [moodsResp, journalsResp] = await Promise.all([
        moodsPayload.length ? callAIAnalyze('/analyze_moods', moodsPayload) : Promise.resolve(null),
        journalsPayload.length
          ? callAIAnalyze('/analyze_journals', journalsPayload)
          : Promise.resolve(null)
      ]);

      if (moodsResp && Array.isArray(moodsResp)) {
        aiStats.moods = {
          predictedEmotionDistribution: countsToSortedArray(countsFromArray(moodsResp, 'predictedEmotion'), topNnum),
          energyDistribution: countsToSortedArray(countsFromArray(moodsResp, 'energyClass'), topNnum),
          thoughtDistribution: countsToSortedArray(countsFromArray(moodsResp, 'thoughtClass'), topNnum),
          socialDistribution: countsToSortedArray(countsFromArray(moodsResp, 'socialClass'), topNnum),
          selfTalkDistribution: countsToSortedArray(countsFromArray(moodsResp, 'selfTalkClass'), topNnum)
        };
      }

      if (journalsResp && Array.isArray(journalsResp)) {
        aiStats.journals = {
          predictedEmotionDistribution: countsToSortedArray(countsFromArray(journalsResp, 'predictedEmotion'), topNnum),
          energyDistribution: countsToSortedArray(countsFromArray(journalsResp, 'energyClass'), topNnum),
          thoughtDistribution: countsToSortedArray(countsFromArray(journalsResp, 'thoughtClass'), topNnum),
          socialDistribution: countsToSortedArray(countsFromArray(journalsResp, 'socialClass'), topNnum),
          selfTalkDistribution: countsToSortedArray(countsFromArray(journalsResp, 'selfTalkClass'), topNnum)
        };
      }
    }

    return res.json({
      overview: {
        totalMoodEntries,
        totalJournals,
        start: start.toISOString(),
        end: end.toISOString()
      },
      primaryMoodDistribution: primaryCounts,
      primaryMoodChart: primaryChart,
      avgIntensityByPrimaryMood: intensityByMood,
      topSubMoods,
      moodTrend,
      moodTrendChart,
      journalsTrend,
      journalsTrendChart,
      journalWordFrequency: topWords,
      ai: aiStats
    });
  } catch (err) {
    console.error('stats error:', err);
    return res.status(500).json({ error: 'Failed to compute statistics', details: err.message });
  }
};
