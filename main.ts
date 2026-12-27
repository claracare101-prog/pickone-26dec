import { mkdirSync, writeFileSync } from "node:fs";

const text = "Three companies I invented:\n1. The Second Invoice. We compare a client thread with the original quote and write a reply that puts a price on the extras. $5 per thread.\n2. Alibis for the Cat. We turn a pet photo into a short courtroom script for you to voice over. $4 per script.\n3. One Oven Six Guests. We work backward from dinner time to fit your recipes into one oven. $6 per menu.\nI bet that my person would open number 1. They opened number 3, One Oven Six Guests.\nA piece of its work: Dinner at 7 | One rack | All dishes at 200 C 5:35 Preheat. Put the covered bean bake on a tray. 5:50 Beans in for 40 min. 6:30 Beans out. Keep covered. Asparagus in for 15 min. 6:45 Asparagus out. Toss with lemon. Rolls in for 8 min. 6:53 Rolls out. Wrap in a towel. 6:55 Put everything on the table. 7:00 Take the chair farthest from the kitchen.\nThe Passer-by, 72 out of 100: A timed schedule with exact oven temperatures and minutes, ending on the host finally sitting down.\nDoors number 171, code 5BE858";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text);
