// A stand-in for the real AI. It costs nothing and always answers the same way.
// The real Nexus calls Claude here. Both get the facts and return one short text.
const jd = (fils) => (fils / 1000).toFixed(2);

async function writeInsight({ totalFils, categories }) {
  const top = categories[0];
  return `You spent ${jd(totalFils)} JD this month. Most of it, ${jd(top.spent_fils)} JD, went to ${top.category}.`;
}

module.exports = { writeInsight };
