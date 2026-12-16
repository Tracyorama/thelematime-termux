#!/usr/bin/env node
import { compute, formatYear } from "thelematime";

const td = compute(new Date());

if (process.argv[2] === "year") {
  console.log(`${formatYear(td.year.docosade, td.year.yearInDocosade)} A.L.`);
} else {
  const sunSign = td.sun.sign.latin.slice(0, 3);
  const moonSign = td.moon.sign.latin.slice(0, 3);
  console.log(`Sun ${td.sun.degree} ${sunSign} : Moon ${td.moon.degree} ${moonSign}`);
}
