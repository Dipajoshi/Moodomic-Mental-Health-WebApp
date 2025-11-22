// Backend/utils/statsUtils.js
const STOPWORDS = new Set([
  "the","and","a","to","of","in","is","it","you","that","he","was","for","on","are","as","with","his","they","i","at","be","this","have","from","or","one","had","by","word","but","not","what","all","were","we","when","your","can","said","there","use","an","each","which","she","do","how","their","if"
]);

function wordFrequency(text = "", topN = 20) {
  if (!text) return [];
  const words = ("" + text).toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
  const counts = Object.create(null);
  for (const w of words) {
    if (STOPWORDS.has(w)) continue;
    counts[w] = (counts[w] || 0) + 1;
  }
  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word, count]) => ({ word, count }));
  return sorted;
}

function countsFromArray(arr = [], key) {
  const counts = Object.create(null);
  for (const item of arr) {
    const v = item[key] ?? "Unknown";
    counts[v] = (counts[v] || 0) + 1;
  }
  return counts;
}

function countsToSortedArray(countObj = {}, topN = 20) {
  return Object.entries(countObj)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN);
}

function makeChartPayloadFromCountsArray(countArr = []) {
  // expects [{ label, count }, ...]
  return {
    labels: countArr.map(x => x.label),
    datasets: [{ label: "count", data: countArr.map(x => x.count) }]
  };
}

function formatDateKey(key) {
  // ensure sorted chronological order if keys are dates as strings
  return key;
}

module.exports = {
  wordFrequency,
  countsFromArray,
  countsToSortedArray,
  makeChartPayloadFromCountsArray
};
