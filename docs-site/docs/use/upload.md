---
title: Add many records from a file
---

# Add many records from a file

You need a role that may add records.

1. Open the list and choose **Add … ▾**, then **Upload a CSV file**.
2. Choose **Download the template**. It's a CSV with the right headings; open it in Excel or Google Sheets.
3. Put one record on each line. **Keep the first line as it is.**
4. Save as CSV, choose the file and **Upload**.

| What you see | What it means |
|---|---|
| "Done: 42 rows added" | Finished |
| "Accepted … in the background" | A bigger file. Reload the list in a while |
| "12 rows weren't added: …" | Every other row is in. See below |

## When some rows weren't added

Rows are added in groups of 1,000. One bad row holds back its whole group, so the list can hold good rows too.

1. Choose **Download the rows not added**. The last column, **Skip Reason**, says what was wrong.
2. Correct the bad rows.
3. **Delete the Skip Reason column**, then upload this file.

Don't upload your first file again: rows already added would be added twice.

## Limits

The size limit, usually 10 MB, and the allowed file types are set in CrudApi. Your role and [row rules](../people/row-rules.md) apply to every row.
