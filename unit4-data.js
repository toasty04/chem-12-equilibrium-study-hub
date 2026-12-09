window.U4_DATA = {
  "topics": {
    "basics": "Acids, bases & conjugates",
    "strength": "Strength & proton competition",
    "constants": "Kw, Ka & Kb",
    "ph": "pH & neutralization",
    "salts": "Salt hydrolysis",
    "indicators": "Indicators & technique",
    "titration": "Titration calculations",
    "curves": "Titration & ion graphs"
  },
  "notes": [
    {
      "title": "1 · Acids, bases and the hydronium ion",
      "source": "Brønsted–Lowry PDF pp. 6–9",
      "body": "<p>In water, H⁺ is represented by H₃O⁺. An Arrhenius acid increases [H₃O⁺]; an Arrhenius base supplies OH⁻. Acidic solutions have [H₃O⁺] > [OH⁻]; basic solutions have the reverse. Both can conduct electricity because they contain mobile ions.</p><p>HCl is hydrochloric (muriatic) acid; H₂SO₄ is sulfuric (battery) acid; CH₃COOH is acetic acid in vinegar; HNO₃ is nitric acid. NaOH is sodium hydroxide (lye), KOH is potassium hydroxide (caustic potash), and NH₃ is ammonia.</p><p>Acids turn blue litmus red; bases turn red litmus blue. These are descriptions, never instructions to taste or touch chemicals. A salt is an ionic compound whose solution may be acidic, basic or neutral; a formula containing H does not automatically mean it is an acid.</p>",
      "example": "HCl + H₂O → H₃O⁺ + Cl⁻. NaOH(s) → Na⁺(aq) + OH⁻(aq). NH₃ makes OH⁻ by reacting with water, even though its formula contains no OH.",
      "trap": "Do not classify every H-containing substance as an acid: CH₄ is neither an acid nor a base in this course. Molecular acids are not all ionic compounds.",
      "check": "Why does electrical conductivity alone fail to identify an unknown as HCl or NaOH?",
      "answer": "Both produce mobile ions in water. An indicator distinguishes their acidic and basic solutions."
    },
    {
      "title": "2 · Proton transfer and conjugate pairs",
      "source": "Brønsted–Lowry PDF pp. 1–5",
      "body": "<p>A Brønsted–Lowry acid donates one H⁺; a base accepts one H⁺. A conjugate pair differs by exactly one H⁺. Remove H⁺ to get a conjugate base (charge decreases by 1); add H⁺ to get a conjugate acid (charge increases by 1).</p><p>Amphiprotic species can donate and accept H⁺: H₂O, HCO₃⁻, H₂PO₄⁻ and HPO₄²⁻. The partner determines the role. A hydrogen attached to carbon does not by itself make a species amphiprotic in this course.</p>",
      "example": "H₂PO₄⁻ + CO₃²⁻ ⇌ HPO₄²⁻ + HCO₃⁻. Acids: H₂PO₄⁻ and HCO₃⁻. Bases: CO₃²⁻ and HPO₄²⁻. Pairs: H₂PO₄⁻/HPO₄²⁻ and HCO₃⁻/CO₃²⁻.",
      "trap": "Conjugate partners are across the reaction arrow, not simply the acid and base on the same side.",
      "check": "Give the conjugate acid and conjugate base of HSO₃⁻.",
      "answer": "Conjugate acid H₂SO₃; conjugate base SO₃²⁻. Check both H count and charge."
    },
    {
      "title": "3 · Strength, concentration and conductivity",
      "source": "Titration Basics PDF pp. 21–24",
      "body": "<p>Strength describes the extent of ionization; concentration describes the amount per litre. A dilute strong acid can have a higher pH than a concentrated weak acid. Strong acids ionize essentially completely in water; weak acids establish a measurable equilibrium.</p><p>Memorize the course strong-acid list: HClO₄, HI, HBr, HCl, HNO₃ and the first ionization of H₂SO₄. Soluble metal hydroxides dissociate into their ions. H₃O⁺ is the strongest acid that persists appreciably in water; OH⁻ is the strongest base that persists appreciably (the levelling effect).</p><p>For comparable concentrations of similar acids, more ionization generally means greater conductivity. Soluble salts dissociate extensively even when one ion is a weak acid or base. Do not use acid strength alone to compare conductivity when concentrations or ion counts differ.</p>",
      "example": "0.100 M CH₃COOH is mostly CH₃COOH molecules, with a small amount of CH₃COO⁻ and H₃O⁺. 0.100 M sodium acetate dissociates to approximately 0.100 M Na⁺ and 0.100 M CH₃COO⁻ before hydrolysis.",
      "trap": "Strong acids do have conjugate bases; those bases have negligible basicity in water. H₂SO₄ does not automatically give [H₃O⁺] = 2C for every pH problem.",
      "check": "Which conjugate base is stronger: F⁻ or CH₃COO⁻? Ka(HF)=3.5×10⁻⁴ and Ka(CH₃COOH)=1.8×10⁻⁵.",
      "answer": "CH₃COO⁻. The weaker acid has the stronger conjugate base."
    },
    {
      "title": "4 · Proton competition and equilibrium direction",
      "source": "Titration Basics PDF pp. 14–15; Calculations PDF p. 12",
      "body": "<p>Identify the acid on each side before comparing Ka. Proton transfer favours the side with the weaker acid and weaker base.</p><div class=\"equation\">K = Ka(reactant acid) / Ka(product acid)</div><p>K > 1: products favoured. K < 1: reactants favoured. This describes equilibrium composition, not reaction speed. Even when reactants are favoured, products need not be completely absent.</p>",
      "example": "H₂CO₃ + CN⁻ ⇌ HCO₃⁻ + HCN. K = (4.3×10⁻⁷)/(4.9×10⁻¹⁰) = 8.8×10². Products are favoured. H₂CO₃ is the stronger acid and CN⁻ the stronger base.",
      "trap": "Do not divide by the Ka of the reactant base or choose a direction using concentration alone.",
      "check": "For HA + B⁻ ⇌ A⁻ + HB, Ka(HA)=2.0×10⁻⁶ and Ka(HB)=5.0×10⁻⁴. Which side is favoured?",
      "answer": "K = 4.0×10⁻³. Reactants are favoured because HB is the stronger acid."
    },
    {
      "title": "5 · Water, Ka and Kb",
      "source": "Titration Basics PDF pp. 16–18; Calculations PDF pp. 13–14",
      "body": "<p>2H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq). Kw = [H₃O⁺][OH⁻] = 1.0×10⁻¹⁴ at 25 °C. Neutral always means [H₃O⁺] = [OH⁻]; neutral pH is 7.00 only when pKw = 14.00.</p><p>HA + H₂O ⇌ H₃O⁺ + A⁻ gives Ka = [H₃O⁺][A⁻]/[HA]. B + H₂O ⇌ BH⁺ + OH⁻ gives Kb = [BH⁺][OH⁻]/[B]. Pure liquid water is omitted.</p><div class=\"equation\">Ka(acid) × Kb(its conjugate base) = Kw</div><p>Only temperature changes these equilibrium constants. Adding acid changes ion concentrations while their product remains Kw at fixed temperature.</p>",
      "example": "For HPO₄²⁻ acting as a base, use Ka of its conjugate acid H₂PO₄⁻: Kb = 1.0×10⁻¹⁴ / 6.2×10⁻⁸ = 1.6×10⁻⁷. Do not use Ka of HPO₄²⁻ acting as an acid.",
      "trap": "On a Ka table, the required acid is the species formed by adding H⁺ to your base.",
      "check": "If warm pure water has Kw = 4.0×10⁻¹⁴, is its pH of about 6.70 acidic?",
      "answer": "No. [H₃O⁺]=[OH⁻]=2.0×10⁻⁷ M, so the water is neutral at that temperature."
    },
    {
      "title": "6 · pH, pOH and strong-electrolyte calculations",
      "source": "Titration Basics PDF pp. 11–13, 19–20",
      "body": "<div class=\"equation\">pH = −log[H₃O⁺] · pOH = −log[OH⁻]<br>[H₃O⁺] = 10⁻ᵖᴴ · [OH⁻] = 10⁻ᵖᴼᴴ<br>pH + pOH = pKw = 14.00 at 25 °C</div><p>A one-unit pH decrease means ten times as much H₃O⁺. For logs, concentration significant figures become decimal places in pH. Keep extra digits until the final answer.</p><p>For a dissolved strong base, account for hydroxide coefficients: [OH⁻] = 2C for Ca(OH)₂. For simple dilution, C₁V₁ = C₂V₂. Near 10⁻⁷ M, water’s contribution cannot always be ignored.</p>",
      "example": "0.00400 M Ca(OH)₂: [OH⁻]=0.00800 M; pOH=2.097; pH=11.903. [H₃O⁺]=1.25×10⁻¹² M.",
      "trap": "Never subtract pH values to neutralize solutions or average their pH values.",
      "check": "How much greater is [H₃O⁺] at pH 3.0 than at pH 5.5?",
      "answer": "10^(5.5−3.0) ≈ 316 times greater."
    },
    {
      "title": "7 · Mixing acids and bases: moles first",
      "source": "Titration Basics PDF pp. 19–20",
      "body": "<ol><li>Balance the reaction and calculate moles: n = CV (litres).</li><li>Convert to H₃O⁺ and OH⁻ equivalents using coefficients.</li><li>Subtract the smaller amount from the larger.</li><li>Divide excess moles by the total solution volume.</li><li>Calculate pH or pOH, then identify whether the answer is acidic or basic.</li></ol><p>At exact equivalence of a strong acid and strong base, use water autoionization. With a weak species, the salt or buffer may control pH instead.</p>",
      "example": "50.0 mL 0.200 M NaOH + 30.0 mL 0.250 M HCl: n(OH⁻)=0.0100 mol, n(H₃O⁺)=0.00750 mol. Excess OH⁻=0.00250 mol in 0.0800 L, so [OH⁻]=0.03125 M; pOH=1.505 and pH=12.495.",
      "trap": "C₁V₁=C₂V₂ alone is a dilution formula. A reaction requires a mole ratio first.",
      "check": "What changes if the same excess moles are present in twice the final volume?",
      "answer": "The excess concentration halves. For excess OH⁻, pOH rises by log 2 ≈ 0.301 and pH falls by 0.301."
    },
    {
      "title": "8 · Weak acids and bases: the ICE method",
      "source": "Titration Basics PDF pp. 7–10",
      "body": "<p>For HA initially at concentration C in water: I = C, 0, 0; C = −x, +x, +x; E = C−x, x, x. Ka = x²/(C−x), where x = [H₃O⁺]. For a weak base use the same pattern with Kb and x = [OH⁻].</p><p>Try x ≈ √(KC), then check 100x/C ≤ 5%. If it fails, solve x² + Kx − KC = 0. Percent ionization = 100x/C. For a measured pH, obtain x first and calculate K = x²/(C−x).</p><p>These simple tables assume no initial common ion and water autoionization is negligible. For successive ionizations of a polyprotic acid, identify which step is being modelled.</p>",
      "example": "0.200 M CH₃COOH, Ka=1.8×10⁻⁵: x≈√(1.8×10⁻⁵×0.200)=1.897×10⁻³ M. Ionization≈0.95%, so the approximation is valid; pH≈2.72. Exact quadratic pH≈2.724.",
      "trap": "For a weak base, −log x is pOH. Convert to pH. Check the 5% rule instead of assuming every weak acid is weak enough.",
      "check": "A 0.300 M acid has pH 2.50. What is its Ka?",
      "answer": "x=10⁻²·⁵⁰=0.003162 M; Ka=x²/(0.300−x)=3.37×10⁻⁵ ≈ 3.4×10⁻⁵."
    },
    {
      "title": "9 · Salt hydrolysis and amphiprotic ions",
      "source": "dissociation.pdf p. 1; Calculations PDF pp. 10–11",
      "body": "<p>First dissociate the soluble salt into ions. Then decide which ions react with water. Group 1 metal ions and anions such as Cl⁻, Br⁻ and NO₃⁻ are spectators in these problems.</p><p>Conjugate bases of weak acids produce OH⁻: F⁻ + H₂O ⇌ HF + OH⁻. Conjugate acids of weak bases produce H₃O⁺: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺. A spectator cation does not belong in the hydrolysis equation.</p><p>If both ions react, compare the cation’s Ka with the anion’s Kb. For an amphiprotic ion compare its acid Ka with Kb=Kw/Ka(conjugate acid). Larger Ka favours acidity; larger Kb favours basicity. Highly charged metal aquo ions, such as Al³⁺, can be acidic.</p>",
      "example": "NH₄NO₂: Ka(NH₄⁺)=5.6×10⁻¹⁰; Kb(NO₂⁻)=10⁻¹⁴/(4.6×10⁻⁴)=2.2×10⁻¹¹. Ka>Kb, so acidic. Na₂SO₃: SO₃²⁻+H₂O⇌HSO₃⁻+OH⁻, so basic.",
      "trap": "“Salt” does not mean neutral. Dissociation into ions and hydrolysis of those ions are different steps.",
      "check": "Why is NaH₂PO₄ acidic but Na₂HPO₄ basic? Use Ka₁=7.5×10⁻³, Ka₂=6.2×10⁻⁸, Ka₃=2.2×10⁻¹³.",
      "answer": "H₂PO₄⁻: Ka₂=6.2×10⁻⁸ > Kw/Ka₁=1.3×10⁻¹². HPO₄²⁻: Kb=Kw/Ka₂=1.6×10⁻⁷ > Ka₃=2.2×10⁻¹³."
    },
    {
      "title": "10 · Indicators and reliable titration technique",
      "source": "Titration Basics PDF pp. 1–6; Calculations PDF pp. 15–18",
      "body": "<p>HInd + H₂O ⇌ H₃O⁺ + Ind⁻. The acid and base forms have different colours. At the transition midpoint [HInd]=[Ind⁻], so pH=pKa and Ka=10⁻ᵖᴴ. Below the range the acid colour dominates; above it the base colour dominates; inside it expect a mixture.</p><p>Equivalence is a stoichiometric condition. The experimental endpoint is the observed indicator change; choose an indicator whose range lies within the steep part of the curve near equivalence. The midpoint model in class is useful, but an actual visible endpoint need not have exactly equal indicator forms.</p><p>Use delivered volume = final minus initial buret reading. Follow the class rule of concordant titres within 0.10 mL, excluding rough/outlier trials with justification. A primary standard is sufficiently pure and stable to prepare an accurately known solution. NaOH is standardized because it absorbs moisture and CO₂.</p>",
      "example": "Titres 24.12, 24.16 and 24.88 mL: use the concordant pair, mean 24.14 mL. An indicator with a transition midpoint at pH 5.4 has Ka=10⁻⁵·⁴=4.0×10⁻⁶.",
      "trap": "Equivalence is not always pH 7. Extra water in the flask changes concentration but not the analyte moles or required titrant moles.",
      "check": "What colour dominates for an indicator yellow as HInd and blue as Ind⁻ when pH is two units above its pKa?",
      "answer": "Blue. [Ind⁻]/[HInd]=10²=100, so the base form dominates."
    },
    {
      "title": "11 · Titration stoichiometry and ionic equations",
      "source": "Calculations PDF pp. 1–6",
      "body": "<ol><li>Balance the acid–base equation.</li><li>Use known titrant CV to get moles.</li><li>Apply the coefficient ratio to find analyte moles.</li><li>Divide by the original analyte aliquot volume.</li><li>Reverse any earlier dilution to find stock concentration.</li></ol><p>Weak acids still react essentially completely with a strong base during a titration. Their small initial ionization does not reduce the total titratable acid.</p><p>For ionic equations split strong aqueous electrolytes. Keep weak acids, weak bases, water and solids intact.</p>",
      "example": "H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O. 30.0 mL acid needs 24.0 mL 0.250 M KOH: n(KOH)=0.00600 mol; n(H₂SO₄)=0.00300 mol; C=0.100 M. For acetic acid: CH₃COOH(aq)+OH⁻(aq)→CH₃COO⁻(aq)+H₂O(l).",
      "trap": "Divide by the original acid volume for its original concentration. Use combined volume only for pH after mixing.",
      "check": "Does 0.100 M HCl require more NaOH than the same volume of 0.100 M CH₃COOH?",
      "answer": "No. Both are monoprotic and contain equal total moles of acid, so they require equal moles of OH⁻."
    },
    {
      "title": "12 · Read the entire titration curve",
      "source": "Calculations PDF pp. 3–9",
      "body": "<p>Check the horizontal axis first: base added makes an acid curve rise; acid added makes a base curve fall. Locate equivalence near the centre of the steep change, then read its volume and pH.</p><ul><li>Strong acid/strong base: equivalence pH 7.00 at 25 °C.</li><li>Weak acid/strong base: equivalence above 7 because the conjugate base hydrolyses.</li><li>Weak base/strong acid: equivalence below 7 because the conjugate acid hydrolyses.</li></ul><p>At half-equivalence in a weak-acid titration, [HA]≈[A⁻] and pH≈pKa. For a weak base, [B]≈[BH⁺], pOH≈pKb, so Kb=10⁻⁽¹⁴⁻ᵖᴴ⁾. Before equivalence, the weak species and its conjugate form a buffer; after equivalence, excess strong titrant controls pH.</p><p>The interactive graphs use monoprotic equilibria, additive volumes and ideal concentrations at 25 °C. Polyprotic curves can have additional equivalence points.</p>",
      "example": "An unknown weak acid reaches equivalence at 30.0 mL. At 15.0 mL the pH is 4.70, so Ka≈10⁻⁴·⁷⁰=2.0×10⁻⁵. For a weak base with half-equivalence pH 9.20, pKb=4.80 and Kb≈1.6×10⁻⁵.",
      "trap": "Use half the equivalence volume, not half the final plotted volume or half the equivalence pH.",
      "check": "Why does a weak-acid titration finish at a basic equivalence point?",
      "answer": "The original acid has been converted mainly to A⁻. A⁻ reacts with water to make OH⁻. There is no excess added NaOH at exact equivalence."
    }
  ],
  "mc": [
    {
      "id": "u4-1",
      "topic": "basics",
      "level": 1,
      "q": "Which species is the hydronium ion?",
      "options": [
        "H₃O⁺",
        "H₂O⁺",
        "OH⁻",
        "H₃O⁻"
      ],
      "correct": 0,
      "why": "A proton associates with water to form H₃O⁺. OH⁻ is hydroxide."
    },
    {
      "id": "u4-2",
      "topic": "basics",
      "level": 1,
      "q": "An Arrhenius base is a substance that, on dissolving, supplies which ion?",
      "options": [
        "OH⁻",
        "H₃O⁺",
        "Any negative ion",
        "H⁺"
      ],
      "correct": 0,
      "why": "The Arrhenius definition focuses on hydroxide in aqueous solution. Proton acceptance is the Brønsted–Lowry definition."
    },
    {
      "id": "u4-3",
      "topic": "basics",
      "level": 1,
      "q": "In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, which reactant is the acid?",
      "options": [
        "H₂O",
        "NH₃",
        "NH₄⁺",
        "OH⁻"
      ],
      "correct": 0,
      "why": "Water loses H⁺ and becomes OH⁻. NH₃ accepts that proton."
    },
    {
      "id": "u4-4",
      "topic": "basics",
      "level": 1,
      "q": "What is the conjugate base of H₂PO₄⁻?",
      "options": [
        "HPO₄²⁻",
        "H₃PO₄",
        "PO₄³⁻",
        "H₂PO₄²⁻"
      ],
      "correct": 0,
      "why": "Remove exactly one H⁺. The charge becomes one unit more negative."
    },
    {
      "id": "u4-5",
      "topic": "basics",
      "level": 1,
      "q": "What is the conjugate acid of SO₃²⁻?",
      "options": [
        "HSO₃⁻",
        "H₂SO₃",
        "SO₄²⁻",
        "HSO₃²⁻"
      ],
      "correct": 0,
      "why": "Add one H⁺, increasing the charge from −2 to −1."
    },
    {
      "id": "u4-6",
      "topic": "basics",
      "level": 2,
      "q": "Which pair consists of conjugates?",
      "options": [
        "HCO₃⁻ and CO₃²⁻",
        "H₃PO₄ and HPO₄²⁻",
        "H₃O⁺ and OH⁻",
        "HNO₂ and NO₃⁻"
      ],
      "correct": 0,
      "why": "Only HCO₃⁻/CO₃²⁻ differs by one H⁺; the other pairs change two H⁺ or oxygen count."
    },
    {
      "id": "u4-7",
      "topic": "basics",
      "level": 2,
      "q": "Consider I HCO₃⁻, II H₂PO₄⁻, III CH₃COO⁻. Which are amphiprotic in the course acid–base model?",
      "options": [
        "I and II only",
        "I and III only",
        "II and III only",
        "I, II and III"
      ],
      "correct": 0,
      "why": "Bicarbonate and dihydrogen phosphate can donate or accept H⁺. Acetate acts as a base here; its carbon-bound H atoms do not make it amphiprotic in this model."
    },
    {
      "id": "u4-8",
      "topic": "basics",
      "level": 2,
      "q": "Complete HSO₄⁻ + NH₃ ⇌ …",
      "options": [
        "SO₄²⁻ + NH₄⁺",
        "H₂SO₄ + NH₂⁻",
        "SO₄⁻ + NH₄",
        "HSO₄²⁻ + NH₃⁺"
      ],
      "correct": 0,
      "why": "HSO₄⁻ donates one proton to NH₃. Both atoms and net charge (−1) are conserved."
    },
    {
      "id": "u4-9",
      "topic": "basics",
      "level": 2,
      "q": "Which statement about aqueous acids and bases is correct?",
      "options": [
        "Both may conduct electric current",
        "Only acids contain mobile ions",
        "All salts are neutral",
        "All acids are ionic compounds before dissolving"
      ],
      "correct": 0,
      "why": "Both acidic and basic aqueous solutions contain mobile ions. Molecular acids can ionize in water; salts can hydrolyse."
    },
    {
      "id": "u4-10",
      "topic": "basics",
      "level": 3,
      "q": "In H₂S + HPO₄²⁻ ⇌ HS⁻ + H₂PO₄⁻, which list contains both acids?",
      "options": [
        "H₂S and H₂PO₄⁻",
        "H₂S and HPO₄²⁻",
        "HS⁻ and HPO₄²⁻",
        "HS⁻ and H₂PO₄⁻"
      ],
      "correct": 0,
      "why": "H₂S donates H⁺ in the forward reaction; H₂PO₄⁻ donates H⁺ in the reverse reaction."
    },
    {
      "id": "u4-11",
      "topic": "strength",
      "level": 1,
      "q": "What distinguishes a strong acid from a weak acid in water?",
      "options": [
        "Extent of ionization",
        "Whether it is concentrated",
        "Number of H atoms in its formula",
        "Whether its solution conducts at all"
      ],
      "correct": 0,
      "why": "Strong acids ionize essentially completely. Weak acids partially ionize, even at high concentration."
    },
    {
      "id": "u4-12",
      "topic": "strength",
      "level": 1,
      "q": "Which is a strong acid in the supplied course list?",
      "options": [
        "HNO₃",
        "HF",
        "CH₃COOH",
        "H₃PO₄"
      ],
      "correct": 0,
      "why": "Nitric acid is strong. The others are weak acids; multiple H atoms do not imply strength."
    },
    {
      "id": "u4-13",
      "topic": "strength",
      "level": 1,
      "q": "Which acid species persists as the strongest acid in water because of levelling?",
      "options": [
        "H₃O⁺",
        "HClO₄ molecules",
        "NH₄⁺",
        "OH⁻"
      ],
      "correct": 0,
      "why": "Acids stronger than H₃O⁺ transfer their proton to water. H₃O⁺ is the levelled acid species."
    },
    {
      "id": "u4-14",
      "topic": "strength",
      "level": 2,
      "q": "For equally concentrated similar weak acids, a larger Ka generally means…",
      "options": [
        "Greater ionization and lower pH",
        "Less ionization and higher pH",
        "Greater concentration but identical ionization",
        "A larger Kb for the conjugate base"
      ],
      "correct": 0,
      "why": "Larger Ka favours acid ionization. The conjugate Kb is Kw/Ka, so it decreases."
    },
    {
      "id": "u4-15",
      "topic": "strength",
      "level": 2,
      "q": "Which conjugate base is strongest? Parent-acid Ka values are shown.",
      "options": [
        "CN⁻; Ka(HCN)=4.9×10⁻¹⁰",
        "F⁻; Ka(HF)=3.5×10⁻⁴",
        "NO₂⁻; Ka(HNO₂)=4.6×10⁻⁴",
        "CH₃COO⁻; Ka(CH₃COOH)=1.8×10⁻⁵"
      ],
      "correct": 0,
      "why": "The smallest parent Ka produces the largest conjugate Kb. HCN is the weakest parent acid."
    },
    {
      "id": "u4-16",
      "topic": "strength",
      "level": 2,
      "q": "Which 0.10 M acid is expected to conduct least in the classroom ionization model?",
      "options": [
        "HCN, Ka=4.9×10⁻¹⁰",
        "CH₃COOH, Ka=1.8×10⁻⁵",
        "HF, Ka=3.5×10⁻⁴",
        "HCl, strong"
      ],
      "correct": 0,
      "why": "HCN has the smallest extent of ionization and therefore the fewest ions at equal concentration."
    },
    {
      "id": "u4-17",
      "topic": "strength",
      "level": 2,
      "q": "HA + B⁻ ⇌ A⁻ + HB. Ka(HA)=8.0×10⁻⁴; Ka(HB)=2.0×10⁻⁶. What is K?",
      "options": [
        "4.0×10²",
        "2.5×10⁻³",
        "1.6×10⁻⁹",
        "4.0×10⁻²"
      ],
      "correct": 0,
      "why": "K=Ka(reactant acid)/Ka(product acid)=400. Products contain the weaker acid."
    },
    {
      "id": "u4-18",
      "topic": "strength",
      "level": 3,
      "q": "For H₂CO₃ + CN⁻ ⇌ HCO₃⁻ + HCN, Ka values are 4.3×10⁻⁷ and 4.9×10⁻¹⁰ respectively. Which is correct?",
      "options": [
        "Products favoured; CN⁻ is the stronger base",
        "Reactants favoured; CN⁻ is the stronger base",
        "Products favoured; HCO₃⁻ is the stronger base",
        "Reactants favoured; HCO₃⁻ is the stronger base"
      ],
      "correct": 0,
      "why": "K≈880>1. CN⁻ is conjugate to the weaker acid HCN, making it the stronger base."
    },
    {
      "id": "u4-19",
      "topic": "strength",
      "level": 3,
      "q": "H₂S + HCO₃⁻ ⇌ HS⁻ + H₂CO₃. Ka(H₂S)=9.1×10⁻⁸; Ka(H₂CO₃)=4.3×10⁻⁷. Which side is favoured?",
      "options": [
        "Reactants, K≈0.21",
        "Products, K≈4.7",
        "Reactants, K≈4.7",
        "Products, K≈0.21"
      ],
      "correct": 0,
      "why": "Divide reactant-acid Ka by product-acid Ka: 0.21. The weaker acid H₂S is on the reactant side."
    },
    {
      "id": "u4-20",
      "topic": "strength",
      "level": 3,
      "q": "Which comparison is justified without assuming equal acid strengths?",
      "options": [
        "A concentrated weak acid can have a lower pH than a very dilute strong acid",
        "Every strong acid has a lower pH than every weak acid",
        "Strong always means high molarity",
        "Weak acids cannot neutralize strong bases completely"
      ],
      "correct": 0,
      "why": "pH depends on both concentration and ionization. Strength alone cannot rank unlike concentrations."
    },
    {
      "id": "u4-21",
      "topic": "constants",
      "level": 1,
      "q": "Which expression is Kw?",
      "options": [
        "[H₃O⁺][OH⁻]",
        "[H₃O⁺]/[OH⁻]",
        "[H₂O]²",
        "[H₃O⁺]+[OH⁻]"
      ],
      "correct": 0,
      "why": "Kw is the product of hydronium and hydroxide concentrations; pure liquid water is omitted."
    },
    {
      "id": "u4-22",
      "topic": "constants",
      "level": 1,
      "q": "At constant temperature, what happens to [OH⁻] if [H₃O⁺] increases tenfold?",
      "options": [
        "It decreases tenfold",
        "It increases tenfold",
        "It stays constant",
        "It becomes zero"
      ],
      "correct": 0,
      "why": "Their product remains Kw. Neither ion disappears entirely."
    },
    {
      "id": "u4-23",
      "topic": "constants",
      "level": 1,
      "q": "Which change alters Kw?",
      "options": [
        "Changing temperature",
        "Adding HCl at fixed temperature",
        "Adding a catalyst",
        "Adding NaOH at fixed temperature"
      ],
      "correct": 0,
      "why": "Equilibrium constants depend on temperature. Added acid or base changes concentrations but not Kw."
    },
    {
      "id": "u4-24",
      "topic": "constants",
      "level": 2,
      "q": "Ka(NH₄⁺)=5.6×10⁻¹⁰. Find Kb(NH₃) at 25 °C.",
      "options": [
        "1.8×10⁻⁵",
        "5.6×10⁻²⁴",
        "5.6×10⁻¹⁰",
        "1.8×10⁵"
      ],
      "correct": 0,
      "why": "Kb=Kw/Ka=1.0×10⁻¹⁴/(5.6×10⁻¹⁰)=1.79×10⁻⁵."
    },
    {
      "id": "u4-25",
      "topic": "constants",
      "level": 2,
      "q": "Which Ka is required to find Kb(HPO₄²⁻)?",
      "options": [
        "Ka of H₂PO₄⁻",
        "Ka of HPO₄²⁻",
        "Ka of H₃PO₄",
        "Ka of water multiplied by Ka of HPO₄²⁻"
      ],
      "correct": 0,
      "why": "Add H⁺ to HPO₄²⁻ to identify its conjugate acid H₂PO₄⁻. Ka and Kb must refer to a conjugate pair."
    },
    {
      "id": "u4-26",
      "topic": "constants",
      "level": 2,
      "q": "Given Ka(H₂C₂O₄)=5.9×10⁻², find Kb(HC₂O₄⁻).",
      "options": [
        "1.7×10⁻¹³",
        "5.9×10⁻¹⁶",
        "1.7×10⁻⁴",
        "5.9×10⁻²"
      ],
      "correct": 0,
      "why": "Kb=10⁻¹⁴/(5.9×10⁻²)=1.7×10⁻¹³. HC₂O₄⁻ acting as a base gains H⁺."
    },
    {
      "id": "u4-27",
      "topic": "constants",
      "level": 2,
      "q": "For F⁻ + H₂O ⇌ HF + OH⁻, the correct equilibrium expression is…",
      "options": [
        "Kb=[HF][OH⁻]/[F⁻]",
        "Ka=[F⁻][H₃O⁺]/[HF]",
        "Kb=[HF]/([F⁻][OH⁻])",
        "Kb=[Na⁺][F⁻]"
      ],
      "correct": 0,
      "why": "The given reaction is base hydrolysis. Use products over reactant, omitting liquid water."
    },
    {
      "id": "u4-28",
      "topic": "constants",
      "level": 3,
      "q": "Water autoionization is endothermic. What happens when pure water is cooled?",
      "options": [
        "Both ion concentrations decrease and Kw decreases",
        "H₃O⁺ decreases but OH⁻ increases",
        "Both ion concentrations increase and Kw decreases",
        "Kw stays fixed at 10⁻¹⁴ at all temperatures"
      ],
      "correct": 0,
      "why": "Cooling favours the reactant water. Both ion concentrations fall together; neutrality is preserved."
    },
    {
      "id": "u4-29",
      "topic": "constants",
      "level": 3,
      "q": "Pure water has Kw=9.0×10⁻¹⁴ at a certain temperature. Which is correct?",
      "options": [
        "[H₃O⁺]=3.0×10⁻⁷ M and the water is neutral",
        "[H₃O⁺]=9.0×10⁻⁷ M and acidic",
        "[H₃O⁺]=1.0×10⁻⁷ M always",
        "pH must be exactly 7.00"
      ],
      "correct": 0,
      "why": "Neutrality requires equal ions, each √Kw=3.0×10⁻⁷ M. Neutral pH here is 6.52."
    },
    {
      "id": "u4-30",
      "topic": "constants",
      "level": 3,
      "q": "An ion X⁻ has Kb=2.5×10⁻⁶. Which Ka belongs to HX at 25 °C?",
      "options": [
        "4.0×10⁻⁹",
        "2.5×10⁻²⁰",
        "4.0×10⁻⁸",
        "2.5×10⁶"
      ],
      "correct": 0,
      "why": "Ka=Kw/Kb=10⁻¹⁴/(2.5×10⁻⁶)=4.0×10⁻⁹."
    },
    {
      "id": "u4-31",
      "topic": "ph",
      "level": 1,
      "q": "[H₃O⁺]=2.0×10⁻³ M. What is the pH?",
      "options": [
        "2.70",
        "3.30",
        "11.30",
        "−2.70"
      ],
      "correct": 0,
      "why": "pH=−log(2.0×10⁻³)=2.70; two significant figures in concentration give two decimals."
    },
    {
      "id": "u4-32",
      "topic": "ph",
      "level": 1,
      "q": "The pH is 4.25. What is [H₃O⁺]?",
      "options": [
        "5.6×10⁻⁵ M",
        "4.25×10⁻⁴ M",
        "1.8×10⁻¹⁰ M",
        "5.6×10⁴ M"
      ],
      "correct": 0,
      "why": "Use 10⁻ᵖᴴ, not pH×10⁻⁴. The third option is [OH⁻] at 25 °C."
    },
    {
      "id": "u4-33",
      "topic": "ph",
      "level": 2,
      "q": "What is the pH of fully dissolved 0.00500 M Ba(OH)₂ at 25 °C?",
      "options": [
        "12.000",
        "11.699",
        "2.000",
        "2.301"
      ],
      "correct": 0,
      "why": "[OH⁻]=2×0.00500=0.0100 M; pOH=2.000; pH=12.000."
    },
    {
      "id": "u4-34",
      "topic": "ph",
      "level": 2,
      "q": "Dilute 10.0 mL of 0.100 M HCl to 100.0 mL. What is the approximate pH?",
      "options": [
        "2.00",
        "1.00",
        "0.10",
        "3.00"
      ],
      "correct": 0,
      "why": "Concentration decreases tenfold to 0.0100 M. For a strong acid this raises pH by one."
    },
    {
      "id": "u4-35",
      "topic": "ph",
      "level": 2,
      "q": "A 0.100 M weak acid has Ka=1.0×10⁻⁵. Its approximate pH is…",
      "options": [
        "3.00",
        "1.00",
        "5.00",
        "11.00"
      ],
      "correct": 0,
      "why": "[H₃O⁺]≈√(KaC)=1.0×10⁻³ M. Ionization≈1%, so the approximation is valid."
    },
    {
      "id": "u4-36",
      "topic": "ph",
      "level": 2,
      "q": "A 0.100 M weak base has Kb=1.0×10⁻⁵. Its approximate pH is…",
      "options": [
        "11.00",
        "3.00",
        "1.00",
        "5.00"
      ],
      "correct": 0,
      "why": "[OH⁻]≈0.00100 M, so pOH≈3.00 and pH≈11.00 at 25 °C."
    },
    {
      "id": "u4-37",
      "topic": "ph",
      "level": 3,
      "q": "Mix 25.0 mL 0.200 M HCl with 40.0 mL 0.100 M NaOH. What is pH?",
      "options": [
        "1.81",
        "2.00",
        "12.19",
        "7.00"
      ],
      "correct": 0,
      "why": "Acid excess=0.00500−0.00400=0.00100 mol in 0.0650 L. [H₃O⁺]=0.01538 M; pH=1.813."
    },
    {
      "id": "u4-38",
      "topic": "ph",
      "level": 3,
      "q": "A 0.200 M monoprotic acid has pH 2.00. What is Ka?",
      "options": [
        "5.3×10⁻⁴",
        "5.0×10⁻²",
        "1.0×10⁻²",
        "2.0×10⁻³"
      ],
      "correct": 0,
      "why": "x=0.0100 M and C−x=0.190 M. Ka=x²/(C−x)=5.26×10⁻⁴."
    },
    {
      "id": "u4-39",
      "topic": "ph",
      "level": 3,
      "q": "For C=0.0100 M and Ka=1.0×10⁻³, √(KaC)=0.00316 M. What should you do next?",
      "options": [
        "Use the quadratic; the estimated ionization is 31.6%",
        "Accept pH=2.50 without checking",
        "Set C−x to zero",
        "Use pH=−log C because Ka is small"
      ],
      "correct": 0,
      "why": "The 5% approximation fails badly. The quadratic gives x≈0.00270 M and pH≈2.57."
    },
    {
      "id": "u4-40",
      "topic": "ph",
      "level": 3,
      "q": "How much NaOH (40.00 g/mol) neutralizes 0.250 L of 0.0800 M HBr?",
      "options": [
        "0.800 g",
        "0.0200 g",
        "1.25 g",
        "3.20 g"
      ],
      "correct": 0,
      "why": "n(HBr)=0.0200 mol; the ratio is 1:1. m(NaOH)=0.0200×40.00=0.800 g."
    },
    {
      "id": "u4-41",
      "topic": "salts",
      "level": 1,
      "q": "Which salt gives a basic aqueous solution?",
      "options": [
        "NaF",
        "KNO₃",
        "NaCl",
        "NH₄Cl"
      ],
      "correct": 0,
      "why": "F⁻ is the conjugate base of weak HF and produces OH⁻. NH₄Cl is acidic."
    },
    {
      "id": "u4-42",
      "topic": "salts",
      "level": 1,
      "q": "Which ion hydrolyses to make NH₄Br acidic?",
      "options": [
        "NH₄⁺",
        "Br⁻",
        "Both equally",
        "Neither"
      ],
      "correct": 0,
      "why": "NH₄⁺ donates H⁺ to water. Br⁻ is a negligible base in this course model."
    },
    {
      "id": "u4-43",
      "topic": "salts",
      "level": 2,
      "q": "Which is the net ionic hydrolysis equation for Na₂CO₃?",
      "options": [
        "CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻",
        "Na⁺ + H₂O ⇌ NaOH + H⁺",
        "CO₃²⁻ + H₂O ⇌ H₂CO₃ + O²⁻",
        "Na₂CO₃ ⇌ 2Na⁺ + CO₃²⁻"
      ],
      "correct": 0,
      "why": "The carbonate ion accepts one proton from water. Dissociation alone (last option) is not hydrolysis."
    },
    {
      "id": "u4-44",
      "topic": "salts",
      "level": 2,
      "q": "Arrange equal-concentration NaBr, NH₄Cl and LiCN in increasing [H₃O⁺].",
      "options": [
        "LiCN < NaBr < NH₄Cl",
        "NH₄Cl < NaBr < LiCN",
        "NaBr < LiCN < NH₄Cl",
        "LiCN < NH₄Cl < NaBr"
      ],
      "correct": 0,
      "why": "LiCN is basic, NaBr is effectively neutral, and NH₄Cl is acidic. Increasing H₃O⁺ means decreasing pH."
    },
    {
      "id": "u4-45",
      "topic": "salts",
      "level": 2,
      "q": "Which equation describes the acidity of NH₄NO₃?",
      "options": [
        "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺",
        "NO₃⁻ + H₂O ⇌ HNO₃ + OH⁻",
        "NH₄⁺ ⇌ NH₃⁺ + H",
        "NH₄NO₃ + H₂O ⇌ NH₄OH + HNO₃"
      ],
      "correct": 0,
      "why": "Only ammonium hydrolyses appreciably. Nitrate is a spectator; do not recombine ions into fictitious molecular products."
    },
    {
      "id": "u4-46",
      "topic": "salts",
      "level": 2,
      "q": "Ka(HF)=3.5×10⁻⁴. Which constant is used in a 0.100 M NaF hydrolysis ICE table?",
      "options": [
        "Kb(F⁻)=2.9×10⁻¹¹",
        "Ka(HF)=3.5×10⁻⁴ directly as Kb",
        "Kw×Ka=3.5×10⁻¹⁸",
        "Kb(Na⁺)=1.0×10⁻¹⁴"
      ],
      "correct": 0,
      "why": "F⁻ is the base, so use Kw/Ka of HF=2.86×10⁻¹¹."
    },
    {
      "id": "u4-47",
      "topic": "salts",
      "level": 3,
      "q": "For NH₄NO₂, Ka(NH₄⁺)=5.6×10⁻¹⁰ and Ka(HNO₂)=4.6×10⁻⁴. Predict the solution.",
      "options": [
        "Acidic because Ka(NH₄⁺)>Kb(NO₂⁻)",
        "Basic because Ka(HNO₂)>Ka(NH₄⁺)",
        "Neutral because both ions react",
        "Basic because the salt has no OH"
      ],
      "correct": 0,
      "why": "Kb(NO₂⁻)=10⁻¹⁴/(4.6×10⁻⁴)=2.2×10⁻¹¹. The ammonium Ka is larger, so acidity dominates."
    },
    {
      "id": "u4-48",
      "topic": "salts",
      "level": 3,
      "q": "For H₂PO₄⁻, acid Ka=6.2×10⁻⁸; Ka(H₃PO₄)=7.5×10⁻³. Predict NaH₂PO₄(aq).",
      "options": [
        "Acidic; 6.2×10⁻⁸ > 1.3×10⁻¹²",
        "Basic; every negative ion is a base only",
        "Neutral; amphiprotic means equal acid and base action",
        "Basic; 7.5×10⁻³ is its Kb"
      ],
      "correct": 0,
      "why": "Kb(H₂PO₄⁻)=Kw/Ka(H₃PO₄)=1.3×10⁻¹². Its acid reaction is stronger."
    },
    {
      "id": "u4-49",
      "topic": "salts",
      "level": 3,
      "q": "A 0.100 M sodium acetate solution has Ka(CH₃COOH)=1.8×10⁻⁵. Its approximate pH is…",
      "options": [
        "8.87",
        "2.87",
        "5.13",
        "7.00"
      ],
      "correct": 0,
      "why": "Kb=5.56×10⁻¹⁰; [OH⁻]≈√(0.100Kb)=7.45×10⁻⁶ M; pOH≈5.13, pH≈8.87."
    },
    {
      "id": "u4-50",
      "topic": "salts",
      "level": 3,
      "q": "Which statement correctly separates dissolution and hydrolysis?",
      "options": [
        "NaF dissociates extensively, but only a small fraction of F⁻ reacts with water",
        "NaF is weakly soluble because HF is weak",
        "All dissolved F⁻ must become HF",
        "Na⁺ reacts with water to supply OH⁻"
      ],
      "correct": 0,
      "why": "A soluble ionic salt can dissociate essentially completely while its weak-base anion hydrolyses only slightly."
    },
    {
      "id": "u4-51",
      "topic": "indicators",
      "level": 1,
      "q": "At an indicator’s transition midpoint, which equality applies?",
      "options": [
        "[HInd]=[Ind⁻]",
        "[H₃O⁺]=[OH⁻] always",
        "[HInd]=[OH⁻]",
        "[Ind⁻]=[H₃O⁺] always"
      ],
      "correct": 0,
      "why": "Equal indicator forms give pH=pKa. This does not imply a neutral solution."
    },
    {
      "id": "u4-52",
      "topic": "indicators",
      "level": 1,
      "q": "Which two species must have different colours?",
      "options": [
        "HInd and Ind⁻",
        "H₃O⁺ and H₂O",
        "HInd and H₂O",
        "Ind⁻ and OH⁻"
      ],
      "correct": 0,
      "why": "The weak indicator acid and its conjugate base must be visually distinguishable."
    },
    {
      "id": "u4-53",
      "topic": "indicators",
      "level": 2,
      "q": "An indicator changes through its midpoint at pH 6.0. Estimate Ka.",
      "options": [
        "1.0×10⁻⁶",
        "6.0×10⁻¹⁴",
        "1.0×10⁻⁸",
        "6.0"
      ],
      "correct": 0,
      "why": "Ka=10⁻ᵖᴴ at the transition midpoint, so 10⁻⁶."
    },
    {
      "id": "u4-54",
      "topic": "indicators",
      "level": 2,
      "q": "HInd is yellow and Ind⁻ is blue; the transition range is pH 4–6. What colour dominates in 0.010 M NaOH?",
      "options": [
        "Blue",
        "Yellow",
        "Green midpoint mixture",
        "Colourless"
      ],
      "correct": 0,
      "why": "pOH=2 and pH=12, far above the transition range. The base form is blue."
    },
    {
      "id": "u4-55",
      "topic": "indicators",
      "level": 2,
      "q": "An indicator has Ka=2.5×10⁻⁴. Its midpoint pH is…",
      "options": [
        "3.60",
        "10.40",
        "2.50",
        "4.00"
      ],
      "correct": 0,
      "why": "pKa=−log(2.5×10⁻⁴)=3.60. 10.40 is the corresponding pOH at 25 °C."
    },
    {
      "id": "u4-56",
      "topic": "indicators",
      "level": 2,
      "q": "Which set of titres should be averaged using the class ±0.10 mL agreement rule: 22.31, 22.36, 23.10 mL?",
      "options": [
        "22.31 and 22.36 mL",
        "All three",
        "22.36 and 23.10 mL",
        "Only the largest titre"
      ],
      "correct": 0,
      "why": "The first two differ by 0.05 mL and are concordant. Mean=22.335 mL, reported 22.34 mL."
    },
    {
      "id": "u4-57",
      "topic": "indicators",
      "level": 2,
      "q": "Why can accurately weighing ordinary NaOH pellets be unsuitable for a primary standard?",
      "options": [
        "NaOH absorbs moisture and CO₂",
        "NaOH cannot react with acids",
        "NaOH has unknown molar mass",
        "NaOH is a weak base"
      ],
      "correct": 0,
      "why": "Absorbed moisture and CO₂ change the effective purity. Standardize against a suitable primary standard."
    },
    {
      "id": "u4-58",
      "topic": "indicators",
      "level": 3,
      "q": "An indicator is red as HInd and yellow as Ind⁻, with pKa=5.0. At pH 3.0, what is [Ind⁻]/[HInd] and the dominant colour?",
      "options": [
        "0.010; red",
        "100; red",
        "0.010; yellow",
        "100; yellow"
      ],
      "correct": 0,
      "why": "The ratio is 10^(pH−pKa)=10⁻². Acid form dominates, so red."
    },
    {
      "id": "u4-59",
      "topic": "indicators",
      "level": 3,
      "q": "Which statement distinguishes endpoint and equivalence correctly?",
      "options": [
        "Endpoint is an observed signal; equivalence is the stoichiometric amount",
        "They always occur at pH 7",
        "Endpoint means all ions disappear",
        "Equivalence is halfway through every indicator colour change"
      ],
      "correct": 0,
      "why": "Select an indicator that minimizes the gap between observed endpoint and stoichiometric equivalence."
    },
    {
      "id": "u4-60",
      "topic": "indicators",
      "level": 3,
      "q": "Water is added to the flask containing a measured acid aliquot before titration. Assuming the endpoint is correctly detected, the required moles of base…",
      "options": [
        "Stay the same because acid moles are unchanged",
        "Double because volume rises",
        "Decrease because pH rises",
        "Become zero because the acid is diluted"
      ],
      "correct": 0,
      "why": "Dilution changes concentration, not acid amount. The stoichiometric titrant requirement remains the same."
    },
    {
      "id": "u4-61",
      "topic": "titration",
      "level": 1,
      "q": "At equivalence, what must match?",
      "options": [
        "Reactant mole amounts in the balanced ratio",
        "Acid and base volumes",
        "Acid and base molarities",
        "[H₃O⁺] and [OH⁻] for every titration"
      ],
      "correct": 0,
      "why": "Equivalence is defined by reaction stoichiometry; equal volumes or a pH of 7 are not general requirements."
    },
    {
      "id": "u4-62",
      "topic": "titration",
      "level": 2,
      "q": "25.0 mL HCl requires 20.0 mL 0.150 M NaOH. What is [HCl]?",
      "options": [
        "0.120 M",
        "0.188 M",
        "0.0667 M",
        "0.00300 M"
      ],
      "correct": 0,
      "why": "n(NaOH)=0.00300 mol=n(HCl); divide by 0.0250 L acid to get 0.120 M."
    },
    {
      "id": "u4-63",
      "topic": "titration",
      "level": 2,
      "q": "20.0 mL H₂SO₄ is fully neutralized by 30.0 mL 0.100 M KOH. What is [H₂SO₄]?",
      "options": [
        "0.0750 M",
        "0.150 M",
        "0.300 M",
        "0.0600 M"
      ],
      "correct": 0,
      "why": "Two KOH per H₂SO₄. Acid moles=0.00300/2=0.00150; divide by 0.0200 L."
    },
    {
      "id": "u4-64",
      "topic": "titration",
      "level": 2,
      "q": "30.0 mL NH₃ requires 24.0 mL 0.125 M HCl. What is [NH₃]?",
      "options": [
        "0.100 M",
        "0.156 M",
        "0.0500 M",
        "0.00300 M"
      ],
      "correct": 0,
      "why": "NH₃+HCl→NH₄Cl is 1:1. 0.00300 mol / 0.0300 L = 0.100 M."
    },
    {
      "id": "u4-65",
      "topic": "titration",
      "level": 2,
      "q": "What is the net ionic reaction of acetic acid with aqueous NaOH?",
      "options": [
        "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O",
        "H⁺ + OH⁻ → H₂O as the full weak-acid reaction",
        "Na⁺ + CH₃COO⁻ → NaCH₃COO(s)",
        "CH₃COOH → CH₃⁺ + COOH⁻"
      ],
      "correct": 0,
      "why": "Keep the weak acid intact. Sodium is a spectator. Acetate remains dissolved."
    },
    {
      "id": "u4-66",
      "topic": "titration",
      "level": 2,
      "q": "The initial buret reading is 1.25 mL and final reading is 24.80 mL. What volume was delivered?",
      "options": [
        "23.55 mL",
        "24.80 mL",
        "26.05 mL",
        "1.25 mL"
      ],
      "correct": 0,
      "why": "Delivered volume is final minus initial, not the final reading alone."
    },
    {
      "id": "u4-67",
      "topic": "titration",
      "level": 3,
      "q": "10.00 mL vinegar is diluted to 100.0 mL. A 25.00 mL aliquot needs 20.00 mL 0.1000 M NaOH. What is the original CH₃COOH concentration?",
      "options": [
        "0.8000 M",
        "0.08000 M",
        "0.2000 M",
        "0.008000 M"
      ],
      "correct": 0,
      "why": "Aliquot contains 0.002000 mol, so diluted C=0.08000 M. Reverse the tenfold dilution: 0.8000 M."
    },
    {
      "id": "u4-68",
      "topic": "titration",
      "level": 3,
      "q": "A student overshoots the NaOH endpoint while determining an unknown acid concentration. The calculated acid concentration is…",
      "options": [
        "Too high",
        "Too low",
        "Unchanged",
        "Exactly zero"
      ],
      "correct": 0,
      "why": "Excess recorded base volume is incorrectly assigned to acid neutralization, inflating calculated acid moles."
    },
    {
      "id": "u4-69",
      "topic": "titration",
      "level": 3,
      "q": "0.5105 g of monoprotic KHP (204.2 g/mol) needs 25.00 mL NaOH. Find [NaOH].",
      "options": [
        "0.1000 M",
        "0.05000 M",
        "0.02042 M",
        "0.2500 M"
      ],
      "correct": 0,
      "why": "KHP moles=0.5105/204.2=0.002500 mol. Ratio 1:1; divide by 0.02500 L."
    },
    {
      "id": "u4-70",
      "topic": "titration",
      "level": 3,
      "q": "Equal volumes of 0.100 M HCl and 0.100 M CH₃COOH are titrated separately with the same NaOH solution. Which comparison is correct?",
      "options": [
        "Same equivalence volume; different equivalence pH",
        "Same equivalence pH; different equivalence volume",
        "Both equivalence pH values must be 7",
        "Weak acid needs less base because it is only partly ionized"
      ],
      "correct": 0,
      "why": "Both contain equal total monoprotic acid moles. The acetate salt hydrolyses at equivalence; chloride does not appreciably."
    },
    {
      "id": "u4-71",
      "topic": "curves",
      "level": 1,
      "q": "The rising curve has its steep centre near pH 7. Which titration fits?",
      "options": [
        "HCl titrated with NaOH",
        "NH₃ titrated with HCl",
        "CH₃COOH titrated with NaOH",
        "NaOH titrated with HCl"
      ],
      "correct": 0,
      "why": "A rising curve means base is added. Equivalence at pH 7 identifies strong acid–strong base at 25 °C.",
      "graph": "strong-acid"
    },
    {
      "id": "u4-72",
      "topic": "curves",
      "level": 2,
      "q": "Use the graph. What is the equivalence volume?",
      "options": [
        "25.0 mL",
        "12.5 mL",
        "50.0 mL",
        "7.0 mL"
      ],
      "correct": 0,
      "why": "The steep change is centred at 25.0 mL. Half-equivalence is 12.5 mL; the axis endpoint is 50.0 mL.",
      "graph": "weak-acid"
    },
    {
      "id": "u4-73",
      "topic": "curves",
      "level": 2,
      "q": "Which species explains the basic equivalence pH on this curve?",
      "options": [
        "A⁻ reacting with water",
        "Excess added OH⁻ at exact equivalence",
        "Unreacted strong acid",
        "Neutral spectator cations"
      ],
      "correct": 0,
      "why": "At equivalence HA has been converted mainly to A⁻, which produces OH⁻ by hydrolysis.",
      "graph": "weak-acid"
    },
    {
      "id": "u4-74",
      "topic": "curves",
      "level": 2,
      "q": "At half-equivalence on this weak-acid curve, pH is about 4.70. Estimate Ka.",
      "options": [
        "2.0×10⁻⁵",
        "2.0×10⁻¹⁰",
        "5.0×10⁴",
        "4.70×10⁻⁷"
      ],
      "correct": 0,
      "why": "At half-equivalence, pH≈pKa, so Ka≈10⁻⁴·⁷⁰=2.0×10⁻⁵.",
      "graph": "weak-acid"
    },
    {
      "id": "u4-75",
      "topic": "curves",
      "level": 2,
      "q": "Which pair matches the falling curve with an acidic equivalence point?",
      "options": [
        "Weak base titrated with strong acid",
        "Strong base titrated with strong acid",
        "Weak acid titrated with strong base",
        "Strong acid titrated with strong base"
      ],
      "correct": 0,
      "why": "The initial solution is basic, acid is added, and the conjugate acid makes equivalence pH below 7.",
      "graph": "weak-base"
    },
    {
      "id": "u4-76",
      "topic": "curves",
      "level": 3,
      "q": "At half-equivalence this weak-base curve has pH≈9.20. Estimate Kb.",
      "options": [
        "1.6×10⁻⁵",
        "6.3×10⁻¹⁰",
        "9.2×10⁻¹⁴",
        "1.6×10⁻⁹"
      ],
      "correct": 0,
      "why": "pOH=14−9.20=4.80=pKb, so Kb=10⁻⁴·⁸⁰≈1.6×10⁻⁵.",
      "graph": "weak-base"
    },
    {
      "id": "u4-77",
      "topic": "curves",
      "level": 3,
      "q": "For the shown weak-acid titration, which indicator range is most suitable near equivalence?",
      "options": [
        "8.2–10.0",
        "1.2–2.8",
        "3.1–4.4",
        "12.0–14.0"
      ],
      "correct": 0,
      "why": "The equivalence pH is about 8.7; 8.2–10.0 lies in the steep region. The low-pH ranges change too early.",
      "graph": "weak-acid"
    },
    {
      "id": "u4-78",
      "topic": "curves",
      "level": 3,
      "q": "At 40.0 mL on this graph, what primarily controls the pH?",
      "options": [
        "Excess strong acid",
        "Only the original weak base Kb",
        "A neutral salt with no hydrolysis",
        "Equal original acid and base concentrations"
      ],
      "correct": 0,
      "why": "Equivalence was at 25.0 mL; at 40.0 mL excess strong acid dominates after neutralization.",
      "graph": "weak-base"
    },
    {
      "id": "u4-79",
      "topic": "curves",
      "level": 2,
      "q": "At fixed temperature, the plotted [OH⁻] versus [H₃O⁺] relationship is…",
      "options": [
        "An inverse curve because their product is constant",
        "A straight increasing line",
        "A horizontal line because OH⁻ is constant",
        "A curve rising exponentially with H₃O⁺"
      ],
      "correct": 0,
      "why": "[OH⁻]=Kw/[H₃O⁺], an inverse relation on linear axes. A logarithmic plot would have a different shape.",
      "graph": "ions"
    },
    {
      "id": "u4-80",
      "topic": "curves",
      "level": 3,
      "q": "Read the strong-base titration at 12.5 mL added HCl. Which statement is correct?",
      "options": [
        "OH⁻ remains in excess and pH is above 7",
        "It is at equivalence because half the graph width is reached",
        "pH equals a weak-base pKb",
        "The solution is acidic because acid was added"
      ],
      "correct": 0,
      "why": "The original OH⁻ is only half neutralized at 12.5 mL, so the solution remains basic. Strong-base titrations have no weak-base buffer half-equivalence rule.",
      "graph": "strong-base"
    }
  ],
  "written": [
    {
      "id": "w1",
      "topic": "basics",
      "title": "Proton transfer with amphiprotic ions",
      "q": "Complete H₂PO₄⁻ + CO₃²⁻ ⇌ … . Identify both conjugate pairs, label the acid and base on each side, and verify net charge.",
      "steps": [
        "Products: HPO₄²⁻ + HCO₃⁻.",
        "Pairs: H₂PO₄⁻/HPO₄²⁻ and HCO₃⁻/CO₃²⁻.",
        "Forward acid H₂PO₄⁻ and base CO₃²⁻; reverse acid HCO₃⁻ and base HPO₄²⁻.",
        "Total charge is −3 on each side."
      ],
      "marks": [
        2,
        2,
        2,
        1
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w2",
      "topic": "strength",
      "title": "Choose the favoured side",
      "q": "For H₂CO₃ + CN⁻ ⇌ HCO₃⁻ + HCN, use Ka(H₂CO₃)=4.3×10⁻⁷ and Ka(HCN)=4.9×10⁻¹⁰. Identify the stronger acid and base, calculate K, and explain the favoured side.",
      "steps": [
        "H₂CO₃ is the stronger acid because its Ka is larger.",
        "CN⁻ is the stronger base because its conjugate acid is weaker.",
        "K=(4.3×10⁻⁷)/(4.9×10⁻¹⁰)=8.8×10².",
        "Products are favoured: they contain the weaker acid HCN and weaker base HCO₃⁻."
      ],
      "marks": [
        1,
        1,
        2,
        2
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w3",
      "topic": "ph",
      "title": "Weak acid: show the ICE table",
      "q": "Find the pH and percent ionization of 0.200 M CH₃COOH, Ka=1.8×10⁻⁵. Write the equilibrium, show I/C/E rows, and justify any approximation.",
      "steps": [
        "CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺.",
        "I: 0.200, 0, 0; C: −x, +x, +x; E: 0.200−x, x, x (M).",
        "Ka=x²/(0.200−x). Approximate x=√(1.8×10⁻⁵×0.200)=1.897×10⁻³ M.",
        "100x/0.200=0.949%, below 5%, so the approximation is valid.",
        "pH≈2.72. Exact quadratic gives x≈1.888×10⁻³ M, pH≈2.724, ionization≈0.944%."
      ],
      "marks": [
        1,
        3,
        2,
        1,
        1
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w4",
      "topic": "ph",
      "title": "Excess reagent after mixing",
      "q": "Mix 25.0 mL 0.200 M HCl and 40.0 mL 0.100 M NaOH at 25 °C. Show a mole balance and calculate final pH. Assume additive volumes.",
      "steps": [
        "H₃O⁺+OH⁻→2H₂O; the reacting ratio is 1:1.",
        "n(acid)=0.00500 mol and n(base)=0.00400 mol.",
        "Excess H₃O⁺=0.00100 mol; total volume=0.0650 L.",
        "[H₃O⁺]=0.00100/0.0650=0.01538 M; pH=1.813≈1.81."
      ],
      "marks": [
        1,
        2,
        2,
        2
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w5",
      "topic": "salts",
      "title": "Hydrolysis: rank and explain",
      "q": "Rank 0.100 M NaBr, NH₄Cl and NaF in increasing pH. Write the relevant hydrolysis equations and calculate pH for NaF. Ka(HF)=3.5×10⁻⁴; Kw=1.0×10⁻¹⁴.",
      "steps": [
        "Order: NH₄Cl < NaBr < NaF.",
        "NH₄⁺+H₂O⇌NH₃+H₃O⁺; F⁻+H₂O⇌HF+OH⁻. Na⁺, Br⁻ and Cl⁻ are spectators.",
        "Kb(F⁻)=Kw/Ka(HF)=2.857×10⁻¹¹.",
        "ICE: 0.100−x, x, x. [OH⁻]≈√(0.100Kb)=1.690×10⁻⁶ M; hydrolysis≈0.00169%, so C−x≈C.",
        "pOH≈5.772; pH≈8.228≈8.23. The usual class approximation neglects the small water contribution."
      ],
      "marks": [
        1,
        2,
        1,
        2,
        2
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w6",
      "topic": "indicators",
      "title": "Indicator logic and technique",
      "q": "Indicator HInd is yellow in acid form and blue in base form, with Ka=1.0×10⁻⁵. Predict colours at pH 3 and pH 7, state the transition-midpoint equality, and distinguish endpoint from equivalence.",
      "steps": [
        "pKa=5.00. At pH 3, acid form dominates: yellow.",
        "At pH 7, base form dominates: blue.",
        "At the midpoint [HInd]=[Ind⁻] and pH=pKa=5.00.",
        "Endpoint is the observed colour change; equivalence is the balanced mole ratio. Choose the indicator range in the steep curve region near equivalence."
      ],
      "marks": [
        1,
        1,
        2,
        2
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w7",
      "topic": "titration",
      "title": "Vinegar: dilution and concordant titres",
      "q": "Dilute 10.00 mL vinegar to 100.0 mL. Titrate a 25.00 mL aliquot with 0.1000 M NaOH. Titres are 19.98, 20.02 and 20.80 mL. Select the concordant trials, calculate the original acid concentration, and write molecular, complete ionic and net ionic equations.",
      "steps": [
        "Use 19.98 and 20.02 mL (difference 0.04 mL); mean=20.00 mL. Exclude 20.80 mL as the nonconcordant result.",
        "n(NaOH)=0.1000×0.02000=0.002000 mol=n(CH₃COOH).",
        "Diluted C=0.002000/0.02500=0.08000 M. Original C=0.08000×100.0/10.00=0.8000 M.",
        "Molecular: CH₃COOH(aq)+NaOH(aq)→CH₃COONa(aq)+H₂O(l).",
        "Complete ionic: CH₃COOH(aq)+Na⁺(aq)+OH⁻(aq)→CH₃COO⁻(aq)+Na⁺(aq)+H₂O(l).",
        "Net ionic: CH₃COOH(aq)+OH⁻(aq)→CH₃COO⁻(aq)+H₂O(l). Keep the weak acid intact."
      ],
      "marks": [
        2,
        2,
        2,
        1,
        1,
        1
      ],
      "level": 2,
      "priority": true
    },
    {
      "id": "w8",
      "topic": "curves",
      "title": "Read a weak-acid titration",
      "q": "The graph is for 25.00 mL of an unknown monoprotic acid titrated with 0.1000 M NaOH. Determine equivalence volume, original acid concentration, half-equivalence pH and Ka. Explain the equivalence pH and select an indicator: bromocresol green (3.8–5.4), bromothymol blue (6.0–7.6), or phenolphthalein (8.2–10.0).",
      "steps": [
        "Equivalence at 25.00 mL; n(base)=0.002500 mol=n(acid).",
        "Original C=0.002500/0.02500=0.1000 M.",
        "Half-equivalence at 12.50 mL, pH≈4.70. Ka≈10⁻⁴·⁷⁰=2.0×10⁻⁵.",
        "Equivalence pH≈8.70: A⁻ hydrolyses to form OH⁻, not excess titrant at exact equivalence.",
        "Phenolphthalein: its range lies in the steep change near basic equivalence."
      ],
      "marks": [
        1,
        2,
        2,
        2,
        1
      ],
      "level": 2,
      "priority": true,
      "graph": "weak-acid"
    },
    {
      "id": "w9",
      "topic": "basics",
      "title": "Two roles for bicarbonate",
      "q": "Write one equation in which HCO₃⁻ acts as an acid with water and one in which it acts as a base. Identify its conjugate partner in each.",
      "steps": [
        "As acid: HCO₃⁻+H₂O⇌CO₃²⁻+H₃O⁺. Conjugate base is CO₃²⁻.",
        "As base: HCO₃⁻+H₂O⇌H₂CO₃+OH⁻. Conjugate acid is H₂CO₃.",
        "Water acts as a base in the first equation and an acid in the second."
      ],
      "marks": [
        2,
        2,
        1
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w10",
      "topic": "strength",
      "title": "Strength is not concentration",
      "q": "Compare 0.00100 M HCl and 0.100 M HA with Ka=1.0×10⁻³. Calculate approximate pH values (use the quadratic for HA) and explain why the weak acid can have the lower pH.",
      "steps": [
        "HCl is strong: [H₃O⁺]≈0.00100 M, pH=3.000.",
        "For HA, x²/(0.100−x)=0.00100. √(KC)=0.0100 M suggests 10% ionization, so use the quadratic.",
        "x=(−0.001+√(0.001²+4×0.001×0.100))/2=0.009512 M; pH≈2.022.",
        "HA is weaker but much more concentrated. pH depends on both ionization and concentration."
      ],
      "marks": [
        1,
        2,
        2,
        2
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w11",
      "topic": "constants",
      "title": "Neutral water at another temperature",
      "q": "At a particular temperature Kw=4.0×10⁻¹⁴. Calculate neutral [H₃O⁺], [OH⁻] and pH. State pH+pOH at this temperature and explain whether pH 7.00 must be neutral.",
      "steps": [
        "Neutral means [H₃O⁺]=[OH⁻]=√Kw=2.0×10⁻⁷ M.",
        "Neutral pH=−log(2.0×10⁻⁷)=6.70.",
        "pH+pOH=pKw=−log(4.0×10⁻¹⁴)=13.40.",
        "pH 7.00 is slightly basic here: [H₃O⁺]=1.0×10⁻⁷ M and [OH⁻]=4.0×10⁻⁷ M."
      ],
      "marks": [
        2,
        1,
        1,
        2
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w12",
      "topic": "constants",
      "title": "Pick the correct row",
      "q": "Find Kb for HPO₄²⁻ and HC₂O₄⁻. Data: Ka(H₂PO₄⁻)=6.2×10⁻⁸; Ka(HPO₄²⁻)=2.2×10⁻¹³; Ka(H₂C₂O₄)=5.9×10⁻²; Ka(HC₂O₄⁻)=6.4×10⁻⁵. Write both base hydrolysis equations.",
      "steps": [
        "HPO₄²⁻+H₂O⇌H₂PO₄⁻+OH⁻; Kb=10⁻¹⁴/(6.2×10⁻⁸)=1.6×10⁻⁷.",
        "HC₂O₄⁻+H₂O⇌H₂C₂O₄+OH⁻; Kb=10⁻¹⁴/(5.9×10⁻²)=1.7×10⁻¹³.",
        "Use the Ka of the species with one additional H⁺, not the acid Ka of the base itself."
      ],
      "marks": [
        3,
        3,
        1
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w13",
      "topic": "ph",
      "title": "Weak base from its conjugate acid",
      "q": "Find pH of 0.150 M NH₃ using Ka(NH₄⁺)=5.6×10⁻¹⁰. Show the ICE table and approximation check.",
      "steps": [
        "Kb=10⁻¹⁴/(5.6×10⁻¹⁰)=1.786×10⁻⁵.",
        "NH₃+H₂O⇌NH₄⁺+OH⁻. I: 0.150,0,0; C:−x,+x,+x; E:0.150−x,x,x.",
        "x≈√(0.150Kb)=1.637×10⁻³ M; 100x/0.150≈1.09%, valid.",
        "pOH≈2.786; pH≈11.214. Exact quadratic gives pH≈11.212."
      ],
      "marks": [
        1,
        3,
        2,
        2
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w14",
      "topic": "ph",
      "title": "Find Ka from measured pH",
      "q": "A 0.300 M solution of unknown monoprotic HA has pH 2.50. Calculate Ka and percent ionization using equilibrium concentrations.",
      "steps": [
        "[H₃O⁺]=10⁻²·⁵⁰=0.003162 M=[A⁻] in this model.",
        "[HA]=0.300−0.003162=0.296838 M.",
        "Ka=(0.003162)²/0.296838=3.37×10⁻⁵≈3.4×10⁻⁵.",
        "Percent ionization=100×0.003162/0.300=1.05%≈1.1%."
      ],
      "marks": [
        1,
        1,
        2,
        1
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w15",
      "topic": "ph",
      "title": "When the 5% shortcut fails",
      "q": "Find pH of 0.0100 M HA with Ka=1.0×10⁻³. Show why √(KaC) is not acceptable and solve the quadratic.",
      "steps": [
        "Shortcut x≈0.003162 M gives 31.6% ionization, exceeding 5%.",
        "x²/(0.0100−x)=0.00100 → x²+0.00100x−0.0000100=0.",
        "Positive root x=0.0027016 M; pH≈2.568≈2.57.",
        "Ionization≈27.0%. Reject the negative root because concentrations cannot be negative."
      ],
      "marks": [
        2,
        2,
        2,
        1
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w16",
      "topic": "ph",
      "title": "Two hydroxides per formula unit",
      "q": "Mix 30.0 mL 0.200 M Ca(OH)₂ with 50.0 mL 0.100 M HCl. Assume the stated base concentration is fully dissolved. Find pH and write the neutralization equation.",
      "steps": [
        "Ca(OH)₂(aq)+2HCl(aq)→CaCl₂(aq)+2H₂O(l).",
        "n(OH⁻)=2×0.200×0.0300=0.0120 mol. n(H₃O⁺)=0.100×0.0500=0.00500 mol.",
        "Excess OH⁻=0.00700 mol in 0.0800 L; [OH⁻]=0.0875 M.",
        "pOH=1.058; pH=12.942≈12.94."
      ],
      "marks": [
        1,
        2,
        2,
        2
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w17",
      "topic": "salts",
      "title": "Both ions hydrolyse",
      "q": "Predict whether NH₄NO₂ is acidic or basic. Ka(NH₄⁺)=5.6×10⁻¹⁰ and Ka(HNO₂)=4.6×10⁻⁴. Write each hydrolysis equation and compare the appropriate constants.",
      "steps": [
        "NH₄⁺+H₂O⇌NH₃+H₃O⁺; Ka=5.6×10⁻¹⁰.",
        "NO₂⁻+H₂O⇌HNO₂+OH⁻; Kb=10⁻¹⁴/(4.6×10⁻⁴)=2.17×10⁻¹¹.",
        "Ka(cation)>Kb(anion), so the solution is acidic. Comparing the two Ka values directly does not answer the question."
      ],
      "marks": [
        2,
        2,
        2
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w18",
      "topic": "salts",
      "title": "Acidic salt: full ICE calculation",
      "q": "Calculate pH of 0.300 M NH₄NO₃. Ka(NH₄⁺)=5.6×10⁻¹⁰. Identify the spectator and write an ICE table.",
      "steps": [
        "NH₄NO₃→NH₄⁺+NO₃⁻. NO₃⁻ is the spectator.",
        "NH₄⁺+H₂O⇌NH₃+H₃O⁺. I:0.300,0,0; C:−x,+x,+x; E:0.300−x,x,x.",
        "x≈√(0.300×5.6×10⁻¹⁰)=1.296×10⁻⁵ M. Percent≈0.00432%, valid.",
        "pH≈4.887≈4.89."
      ],
      "marks": [
        1,
        3,
        2,
        1
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w19",
      "topic": "indicators",
      "title": "Choose by range, then calculate",
      "q": "An indicator transitions from red to yellow over pH 4.0–6.0. Estimate Ka from the midpoint and predict the dominant colour in 2.0×10⁻³ M HCl and 1.0×10⁻³ M NaOH.",
      "steps": [
        "Midpoint pH=5.0; Ka≈10⁻⁵.",
        "HCl is strong: pH=−log(0.0020)=2.70, below the range, so red.",
        "NaOH: pOH=3.00 and pH=11.00, above the range, so yellow.",
        "In the transition region both forms contribute; exact perceived colour depends on the indicator."
      ],
      "marks": [
        2,
        2,
        2,
        1
      ],
      "level": 2,
      "priority": false
    },
    {
      "id": "w20",
      "topic": "titration",
      "title": "Standardize sodium hydroxide",
      "q": "0.5105 g of monoprotic KHP (204.2 g/mol) requires 25.00 mL NaOH. Calculate [NaOH]. Then find [H₂SO₄] if 20.00 mL acid needs 30.00 mL of that base for complete neutralization.",
      "steps": [
        "n(KHP)=0.5105/204.2=0.002500 mol=n(NaOH).",
        "[NaOH]=0.002500/0.02500=0.1000 M.",
        "H₂SO₄+2NaOH→Na₂SO₄+2H₂O. n(base)=0.003000 mol; n(acid)=0.001500 mol.",
        "[H₂SO₄]=0.001500/0.02000=0.07500 M."
      ],
      "marks": [
        2,
        1,
        2,
        1
      ],
      "level": 3,
      "priority": false
    },
    {
      "id": "w21",
      "topic": "curves",
      "title": "Read a weak-base titration",
      "q": "This curve represents 25.00 mL of a weak base titrated with 0.1000 M HCl. Find the equivalence volume, base concentration, half-equivalence pH, Kb, and a suitable indicator range. Explain why equivalence is acidic.",
      "steps": [
        "Equivalence volume≈25.00 mL; base concentration=(0.1000×0.02500)/0.02500=0.1000 M.",
        "Half-equivalence volume=12.50 mL; pH≈9.20.",
        "pOH≈4.80=pKb; Kb≈10⁻⁴·⁸⁰=1.6×10⁻⁵.",
        "At equivalence BH⁺ hydrolyses to make H₃O⁺; graph pH≈5.25.",
        "Bromocresol green (3.8–5.4) is a suitable choice near the acidic steep change."
      ],
      "marks": [
        2,
        1,
        2,
        2,
        1
      ],
      "level": 2,
      "priority": false,
      "graph": "weak-base"
    },
    {
      "id": "w22",
      "topic": "curves",
      "title": "Calculate three positions on a curve",
      "q": "The graph shows 25.00 mL 0.1000 M HCl titrated with 0.1000 M NaOH. Calculate pH at 0.00, 25.00 and 30.00 mL added base. Compare with the curve.",
      "steps": [
        "Initially [H₃O⁺]=0.1000 M; pH=1.0000.",
        "At 25.00 mL, moles acid=base=0.002500 mol. Neutral strong-acid/strong-base equivalence: pH=7.00 at 25 °C.",
        "At 30.00 mL, excess OH⁻=0.003000−0.002500=0.0005000 mol in 0.05500 L.",
        "[OH⁻]=0.009091 M; pOH=2.0414; pH≈11.9586."
      ],
      "marks": [
        1,
        2,
        2,
        2
      ],
      "level": 2,
      "priority": false,
      "graph": "strong-acid"
    },
    {
      "id": "w23",
      "topic": "curves",
      "title": "Explain the inverse ion graph",
      "q": "Use the plotted ion relation at 25 °C. Calculate [OH⁻] at [H₃O⁺]=1.0×10⁻⁷ M and 5.0×10⁻⁷ M. Explain the shape and what happens to the relation if temperature changes.",
      "steps": [
        "[OH⁻]=Kw/[H₃O⁺]. At 1.0×10⁻⁷ M, [OH⁻]=1.0×10⁻⁷ M.",
        "At 5.0×10⁻⁷ M, [OH⁻]=2.0×10⁻⁸ M.",
        "The product is constant, so one ion falls as the other rises; the linear-axis graph is an inverse curve, not a straight line.",
        "Changing temperature changes Kw and therefore the numerical curve. Neutrality still requires equal ion concentrations."
      ],
      "marks": [
        1,
        1,
        2,
        2
      ],
      "level": 2,
      "priority": false,
      "graph": "ions"
    },
    {
      "id": "w24",
      "topic": "titration",
      "title": "Explain systematic error",
      "q": "An acid is titrated with standardized NaOH. For each mistake predict the effect on calculated acid concentration: (a) overshooting the endpoint; (b) an air bubble initially in the buret tip fills during titration; (c) adding distilled water to the flask before titration. Explain using moles.",
      "steps": [
        "(a) Too high: the recorded base volume exceeds the true amount needed for acid neutralization.",
        "(b) Too high: some recorded volume fills the tip instead of reaching the flask, yet is counted as delivered to the acid.",
        "(c) No change in the stoichiometric result if endpoint is detected correctly: acid moles are unchanged despite dilution."
      ],
      "marks": [
        2,
        2,
        2
      ],
      "level": 3,
      "priority": false
    }
  ],
  "sources": [
    {
      "name": "4. Bronsted - Lowry Theory of Acids and Bases-compressed.pdf",
      "pages": 9,
      "map": "pp. 1–5: Brønsted–Lowry, conjugates and amphiprotic species; pp. 6–9: Arrhenius, hydronium and common acids/bases."
    },
    {
      "name": "11. AcidBase Titration - The Basics-compressed.pdf",
      "pages": 24,
      "map": "pp. 1–6: titration, indicators, concordance and standards; pp. 7–10: weak-acid/base ICE; pp. 11–13: pH and pOH; pp. 14–15: proton competition; pp. 16–18: Kw/Ka/Kb; pp. 19–20: mixing; pp. 21–24: strength and class Ka table."
    },
    {
      "name": "12. Acid and Base Titration - Calculations-compressed.pdf",
      "pages": 22,
      "map": "pp. 1–9: titration calculations, curves and half-equivalence; pp. 10–11: hydrolysis MC; p. 12: favoured-side MC; pp. 13–14: constants and ion graph MC; pp. 15–18: indicators; pp. 19–20: strength MC; pp. 21–22: introductory MC."
    },
    {
      "name": "dissociation.pdf",
      "pages": 1,
      "map": "Salt dissociation followed by hydrolysis: sulfite and ammonium examples."
    }
  ]
};
