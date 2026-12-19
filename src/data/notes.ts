export const decisions = [
  {
    project: 'hyperspace',
    title: 'Combine exact matches with search by meaning',
    text: 'Someone looking for “robots that look like people” may never type “humanoid.” I combined vector similarity with full-text search in TiDB and gave matching titles extra weight. I used queries like this one to test the ranking.',
    short: 'I combined vector search with BM25 so both plain-language questions and exact titles could find the right topic.',
  },
  {
    project: 'skytec-stockroom',
    title: 'Read the stock count back after every update',
    text: 'QuickBooks sometimes accepted an update without changing the quantity. I added a second request to check the saved value. That extra call let us tell staff which item was out of sync while they could still correct it.',
    short: 'I checked the saved quantity after every write and flagged mismatches for staff.',
  },
  {
    project: 'dermascan',
    title: 'Give slow training jobs a stopping point',
    text: 'Most images took 0.1 to 0.2 seconds to process. I used the run logs to set a five-second limit per image and a five-minute limit per epoch. That left room for slower inputs without letting one file tie up the entire night.',
    short: 'I used training logs to choose separate timeouts for individual images and whole epochs.',
  },
]

export const reflections = [
  {
    title: 'Ask what “available” means.',
    text: 'At Skytec, a stock count could mean everything the company owned or just what the yard could dispatch. Mixing those up gave us the wrong number. Now I ask who will use a field and what decision they’ll make with it.',
  },
  {
    title: 'Keep the question that broke the search.',
    text: 'A search result can look reasonable and still miss what someone meant. The most useful tests I wrote for HyperSpace were ordinary questions with a specific topic I expected to find.',
  },
  {
    title: 'Leave a useful record for the next person.',
    text: 'When I worked in campus IT, recording the room, symptoms and fix let us see which classrooms kept having the same problem. That’s what I want from a report. It should help someone decide where to look next.',
  },
]
