# Share Project Knowledge via Lark Wiki

## Initial Setup

1. Have your knowledge base administrator select a team Wiki space in Lark or Feishu and confirm which members can view or edit it. Organizing folders by project—then splitting design docs, engineering standards, and troubleshooting notes by repository—works best.
2. Each teammate authorizes Hub on their own PC using their own bot and model accounts.
3. Open **Project Knowledge Base** in the workbench and connect using the same Wiki space URL or space ID. After syncing, search for a known document to verify its title, body, and project mapping.
4. Always cross-check critical decisions against the original Lark document. When permissions change, verify access in Lark first and then re-sync.

## Sharing Notes & Lessons Learned

Record the symptom, affected project, fix, and verification evidence. Remove private chats, customer data, sign-in links, and secrets before sharing, and double-check the target space and visibility before publishing. Syncing existing team docs and publishing a local note are separate, explicit actions.

Include the project, repository, and module in the title or opening line—for example, `Orders Service · Export Module · Large Export Timeout`—so teammates can find established answers before investigating from scratch.

## Troubleshooting Missing Content

- **Cannot open the doc in Lark either:** Ask the space admin to verify member or document permissions. Sharing a link does not grant access.
- **Opens in Lark, but missing in Hub:** Confirm your signed-in organization, Wiki space, and active project filter, inspect the latest sync receipt, and refresh.
- **Execution permissions stay separate:** Sharing team documentation never grants teammates access to command your bot, approve cards, or run tasks on your PC.

For legacy group-feed and Base collaboration docs, see the [v1.7.0 collaboration guide](https://github.com/phily027/lark-hub-studio/blob/v1.7.0/docs/TEAM-COLLAB.md).
