---
title: Row rules
---

# Row rules

A role says which tables someone may use. A row rule limits them to **some of the records**.

| Choose | So that | Example |
|---|---|---|
| **Belong to them** | A column holds the person's email or LoginLink ID | Only tasks assigned to me |
| **Match their details** | A value looked up for each person in another table matches | Only clients in my own region |
| **Only some kinds** | A column has one of the values you pick | Only open invoices |

## Set one

1. Open the database's **Access → Roles**, and choose **Row rules** beside a role.
2. Choose **+ Add a rule**, then the list it limits.
3. Choose which records, and answer the short questions. MyDash shows real examples from your data.
4. Choose what they may do with those records: look only, look and make changes, or everything.
5. Read the sentence at the end. It shows what the rule would mean for you. Then save.

You can set rules on your own roles and on Reader, Writer and Editor. A rule applies in this database only.

## Good to know

- CrudApi applies the rule to every request, so it holds in lists, searches, counts, edits and deletes.
- Someone the rule can't place, such as a person with no region, sees nothing in that list.
- If several rules apply, test with a real person before relying on them.
- To delete a record whose linked records are hidden from you, ask someone who can see them all.
