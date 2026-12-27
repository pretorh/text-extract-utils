# Text extract utilities

Utilities to extract and parse text from strings, documents

## Generate CSV

`generateCsv` accepts extracted lines (one column), arrays of cells (no header),
or objects (one header row with keys in first-seen order). Missing fields are
empty. Commas, double quotes and embedded newlines are escaped automatically.

```ts
import { generateCsv } from 'text-extract-utils';

generateCsv(['one', 'two, three']); // 'one\n"two, three"\n'
generateCsv([['Ada', 3], ['Lin', 5]]); // 'Ada,3\nLin,5\n'
generateCsv([{ name: 'Ada', count: 3 }, { name: 'Lin' }]); // 'name,count\nAda,3\nLin,\n'
```
