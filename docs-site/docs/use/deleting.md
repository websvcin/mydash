---
title: Deleting safely
---

# Deleting safely

Records are often linked: deleting a client may take its projects, tasks and notes with it. MyDash checks **before** anything is deleted and tells you.

| What you see | What it means |
|---|---|
| "Nothing else uses it." | Only this record goes |
| 🗑 "4 Tasks will also be deleted" | Linked records go too |
| ✎ "2 Time entries will lose their Task" | They stay, with that link emptied |
| 🔒 "1 Invoice uses it" | The database refuses. Change those first, or choose **Delete it and everything that uses it** |

To confirm, you type `DELETE` and the number of records, such as `DELETE 13`. Above 1,000 records or 10 tables, you type the record's name instead.

For deletes that go several levels deep, you first see the size, then a tree of every table, which you can download as a CSV.

- **All or nothing:** if any part fails, nothing is deleted.
- **If something changed** since you looked, MyDash stops and shows the new numbers.
- **If some linked records are hidden from you**, you can't delete them by accident: MyDash refuses and says whom to ask.
- **Turn it off instead** appears when the record has an Active switch.

Deleted records can't be brought back. Keep database backups.
