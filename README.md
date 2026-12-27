# Roman Pay, Prices, Coins and Measures

What Romans, Greeks and Egyptians were paid, what they were given to eat, and what things cost: 4,056 entries on pay, rations, prices, coins, and weights and measures, from about 2700 BC to the 7th century AD. It covers 501 offices and army ranks, with what each paid or that it was unpaid, the wages of working people, the price limits of Diocletian's edict of AD 301, dated prices from papyri of Roman Egypt, and the value and size of ancient coins and measures. Click a row for the evidence and the source. By Mark Vickery. It is a companion to *Roman Offices, Ranks and Priesthoods* and *People of the Roman World*.

## How the site works

There is no server and no database. `index.html` and `app.js` read `data/pay.json` and search it in the browser.

## Files

- `index.html`, `app.js`: the page.
- `data/pay.json`: the data, built from five lists (pay, rations, prices, coins, weights and measures).
- `LICENSE`, `README.md`, `readme.txt`, `SEO_Info.txt`: licence, descriptions and web page names.

## Updating the site

1. Edit the lists in the `Roman_Pay_Weights_Measures_Costs` project folder.
2. Run `python -I scripts\build_site_data.py` there.
3. Upload the changed files in `WebFiles` to the GitHub repository.

## Sources

Sources: the ancient writers and papyri named in each entry. Army pay: mostly the scale worked out by M. A. Speidel; procurators' grades: the lists of H.-G. Pflaum. The edict of AD 301: the translation by A. Kropff (2016) and the tables of M. Dalka (2002). Cicero's letters: the translation by E. S. Shuckburgh, Perseus Digital Library (CC BY-SA 4.0). Ancient texts: Athenaeus, Cicero, Demosthenes, Dio Chrysostom, Diodorus, Diogenes Laertius, Herodian, the Historia Augusta, Julian, Juvenal, Livy, Lucian, Martial, Philostratus, Plutarch, Seneca the Younger, Suetonius, Tacitus, Valerius Maximus and Xenophon were read in the digital editions of the Perseus Digital Library (https://www.perseus.tufts.edu/, CC BY-SA 4.0). Athenaeus is the translation by C. D. Yonge (1854). Letters of Cassiodorus: the translation by Thomas Hodgkin (1886), from Project Gutenberg. Coins: Online Coins of the Roman Empire (OCRE) and Coinage of the Roman Republic Online (CRRO), American Numismatic Society (https://numismatics.org/ocre/, ODbL 1.0). Philo was read in the First1KGreek editions of the Open Greek and Latin Project (CC BY-SA 4.0). Curtius Rufus, Horace, Macrobius and Quintilian were read in the Latin texts of the Tesserae Project (UB Public License 1.0). Other authors come from The Latin Library and from older translations, out of copyright. Facts were taken from these texts and put in new words. Papyri: Papyri.info (CC BY 3.0). Inscriptions: EDCS through the LIST dataset v1.2 (CC BY 4.0); Roman Inscriptions of Britain and I.Sicily (CC BY 4.0); Inscriptions of Aphrodisias 2007 (CC BY 2.5, http://insaph.kcl.ac.uk/); Inscriptions of Roman Tripolitania 2021 (CC BY-NC-SA 4.0); MAMA XI, Monumenta Asiae Minoris Antiqua XI (P. Thonemann and others, CC BY-NC-SA 3.0); Cretan Institutional Inscriptions (I. Vagionakis, CC BY-NC-SA 4.0); Collection of Greek Ritual Norms (J.-M. Carbon, S. Peels and V. Pirenne-Delforge, CC BY-NC-SA 4.0); Inscriptions of Roman Cyrenaica 2020 (CC BY-NC-SA); Inscriptions of Greek Cyrenaica (CC BY-NC 4.0); Inscriptions of the Northern Black Sea (CC BY 2.0 UK); facts from Porena and others, Inscriptions of the praetorian prefects 284 to 395 (Roma Tre Press, 2025); Greek inscriptions through the GIST dataset v1.1. Dictionary entries on coins and measures: Lewis and Short, and Liddell, Scott and Jones, Perseus Digital Library (CC BY-SA). Coins and measures: mostly Wikipedia tables (CC BY-SA 4.0), after W. Smith, A Dictionary of Greek and Roman Antiquities. The data has been selected, merged and annotated from these sources and changed from the originals.

&copy; 2026 Mark Vickery. Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
