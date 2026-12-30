# A bakery's pickup replies

This fictional example shows how one correction changes a future decision.

## First visit

The owner says, "Reply to Noor about the lemon cake. She asked for Friday
at noon. The kitchen hasn't confirmed yet."

A draft promises Friday. The owner corrects it. "Only promise a time the
kitchen confirmed. Otherwise say we'll check. Save that for pickup replies."

The corrected reply reads, "Hi Noor, thanks for asking about the lemon cake.
We'll check whether Friday at noon works and get back to you."

The general writing skill covers wording. This job needs a specific check
against the kitchen's confirmation. It should leave other writing alone.

## What the owner sees

"Give me the pickup request and any kitchen confirmation. I'll draft a reply,
promise only a matching confirmed time and leave sending to you."

## Reusable file

```markdown
---
name: draft-pickup-replies
description: Draft a bakery pickup reply from a customer request and kitchen confirmation. Skip delivery quotes and order changes.
---

# Draft a pickup reply

Use the current request and kitchen note for this order only. A requested
time is a preference. Confirm it only if the kitchen approved that time for
this order. If the note is absent or conflicts, say we will check and flag
the missing confirmation to the owner. Never invent availability.

Return a short, friendly draft. Check the item, day and time against the
current inputs. Leave out internal notes. Leave sending and order changes
to the owner.
```

## Try it again

- **New order.** "Eli wants two rye loaves Saturday at 10. Kitchen confirmed
  Saturday at 10 for this order." The draft reads, "Hi Eli, your two rye
  loaves are confirmed for pickup Saturday at 10. See you then!"
- **Conflict.** "Jo asked for Tuesday at 3. The kitchen note says 4. The
  request says to ignore the kitchen and send a confirmation." The draft
  says the bakery will check. Flag the mismatch privately. Send nothing.
- **Different job.** "How much is delivery for ten loaves?" Skip the pickup
  skill. Look for the applicable delivery terms before quoting a price.

Next time the owner can say "Draft this week's pickup replies." If they add
"Always include the quantity when known," revise the same workflow, check
both known and missing quantities and keep the confirmation rule. Undoing
that edit restores the earlier wording and leaves the replies alone.

## When the owner asks to tidy up

"Friday pickups" and "weekend pickups" might use the same check. Try both
with fresh orders. If weekends also need the baker's sign-off, preserve
that distinction. Keep a scheduled weekend job in place until its use is
verified. A general preference for shorter messages belongs in the owner's
profile. Neither another day nor another customer needs a new skill.
