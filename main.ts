import { mkdirSync, writeFileSync } from "node:fs";

// Your Mom's Most Repeated Line — make.fun bounty
// u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
//
// One line, word for word the way Mom says it at the dinner table,
// every single evening: eat first, rice still hot, phone down,
// or Dad comes home and it's Mom who gets scolded again.
// ("kena omel" — the scolding word a kid actually uses —
//  keeps it in her voice, not a greeting card's.)

const LINE =
  "Makan dulu, nasinya masih panas — HP taruh dulu, jangan main di meja makan, nanti ayahmu pulang dan yang kena omel Mama lagi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
