const DNA_CELL_LABELS = [
  ["Cell membrane", ["plasma membrane"], 78, 377],
  ["Cytoplasm", ["cytosol"], 122, 195],
  ["DNA", ["deoxyribonucleic acid", "double helix"], 310, 182],
  ["Nuclear envelope", ["nuclear membrane"], 469, 193],
  ["Transcription", ["rna synthesis"], 310, 339],
  ["mRNA", ["messenger rna"], 362, 401],
  ["Nuclear pore", ["nuclear pore complex"], 308, 455],
  ["tRNA", ["transfer rna", "trna carrying an amino acid"], 429, 463],
  ["Growing polypeptide", ["polypeptide", "amino acid chain", "polypeptide chain", "protein chain", "growing protein"], 348, 488],
  ["Translation", ["ribosome", "protein synthesis"], 358, 599],
  ["mRNA", ["messenger rna"], 248, 532]
];

const DNA_TRANSLATION_LABELS = [
  ["Translation phase", "Elongation"],
  ["Large shaded structure", "Ribosome"],
  ["Strand running 5′ to 3′", "mRNA", ["messenger rna"]],
  ["Bracket above Met–Pro–Ser", "Growing polypeptide", ["polypeptide", "polypeptide chain", "amino acid chain", "protein chain", "growing protein"]],
  ["Circle marked Arg", "Arginine", ["arg", "amino acid"]],
  ["Molecule carrying Arg", "tRNA", ["transfer rna"]],
  ["GCC triplet on that molecule", "Anticodon", ["trna anticodon"]],
  ["Bracketed AGU triplet on mRNA", "Codon", ["mrna codon", "rna codon"]]
];
// Positions on the original worksheet for the corresponding translation fields.
const DNA_TRANSLATION_SPOTS = [
  [945,201], [978,456], [752,507], [1080,235],
  [1105,301], [1105,339], [1105,377], [1003,523]
];

const DNA_AMINO_ACIDS = [
  "Alanine", "Arginine", "Asparagine", "Aspartic acid", "Cysteine", "Glutamic acid",
  "Glutamine", "Glycine", "Histidine", "Isoleucine", "Leucine", "Lysine", "Methionine",
  "Phenylalanine", "Proline", "Serine", "Threonine", "Tryptophan", "Tyrosine", "Valine", "Stop"
];
const DNA_TEMPLATE_CODONS = ["TAC", "GCA", "TTA", "CGT"];
const DNA_SEQUENCE_ANSWERS = ["AUG", "CGU", "AAU", "GCA"];
const DNA_AMINO_ANSWERS = ["Methionine", "Arginine", "Asparagine", "Alanine"];

// Crop the existing worksheet image in CSS, keeping the original artwork and labels.
function dnaFigure([left, top, width, height], alt, hotspots = ""){
  return `<div class="dnaFigure" style="aspect-ratio:${width}/${height}">
    <img src="biology-graphic-review/page-6.png" alt="${alt}" style="width:${122400/width}%;left:${-100*left/width}%;top:${-100*top/height}%">
    ${hotspots}
  </div>`;
}

function dnaField(label, id, control){
  return `<div class="dnaField"><label for="${id}">${label}</label>
    ${control}<small id="${id}-feedback"></small></div>`;
}

function dnaTextField(label, id, codon = false){
  return dnaField(label, id, `<input id="${id}" aria-describedby="${id}-feedback" autocomplete="off" spellcheck="false"${codon?' autocapitalize="characters"':""}>`);
}

function dnaHotspots([left, top, width, height], points, diagram){
  return points.map(([x,y], i)=>`<button type="button" class="dnaSpot"
    aria-label="Go to ${diagram} label ${i+1}" style="left:${100*(x-left)/width}%;top:${100*(y-top)/height}%"
    data-dna-target="dna-${diagram}-${i+1}">${i+1}</button>`).join("");
}

function dnaPracticeMarkup(){
  const cellFrame = [50, 163, 535, 500];
  const translationFrame = [685, 180, 483, 370];
  const cellPoints = DNA_CELL_LABELS.map(([, , x, y])=>[x,y]);
  return `<h2>DNA &amp; Protein Synthesis</h2>
    <p class="muted">Best viewed in a full-screen window.</p>
    <form id="dnaPracticeForm">
      <section class="reviewCard dnaExercise">
        <h3>Label the cell</h3>
        <p>Select a number on the original diagram or type into the matching field.</p>
        <div class="dnaPair">
          ${dnaFigure(cellFrame, "Original worksheet cell diagram with labels 1 through 11.", dnaHotspots(cellFrame, cellPoints, "cell"))}
          <div class="dnaLabelFields">${DNA_CELL_LABELS.map((_,i)=>dnaTextField(`Label ${i+1}`, `dna-cell-${i+1}`)).join("")}</div>
        </div>
      </section>
      <section class="reviewCard dnaExercise">
        <h3>Label the translation diagram</h3>
        <p>Select a number on the diagram or type into the matching field.</p>
        <div class="dnaPair">
          ${dnaFigure(translationFrame, "Original translation diagram with labels 1 through 8.", dnaHotspots(translationFrame, DNA_TRANSLATION_SPOTS, "translation"))}
          <div class="dnaLabelFields">${DNA_TRANSLATION_LABELS.map(([label],i)=>dnaTextField(`${i+1}. ${label}`, `dna-translation-${i+1}`)).join("")}</div>
        </div>
      </section>
      <section class="reviewCard dnaExercise">
        <h3>Transcribe and translate</h3>
        <p>Use the DNA template to write each mRNA codon. Use the original codon wheel from the center outward to choose its amino acid.</p>
        <div class="dnaReference">
          ${dnaFigure([94,1035,435,440], "Original mRNA codon wheel.")}
          ${dnaFigure([579,1014,605,472], "Original comparison of RNA and DNA.")}
        </div>
        <div class="dnaCodons">${DNA_TEMPLATE_CODONS.map((triplet,i)=>`<fieldset>
          <legend>DNA <strong>${triplet}</strong></legend>
          ${dnaTextField("mRNA codon", `dna-codon-${i+1}`, true)}
          ${dnaField("Amino acid", `dna-amino-${i+1}`, `<select id="dna-amino-${i+1}" aria-describedby="dna-amino-${i+1}-feedback">
            <option value="">Choose</option>${DNA_AMINO_ACIDS.map(amino=>`<option>${amino}</option>`).join("")}
          </select>`)}
        </fieldset>`).join("")}</div>
      </section>
      <div class="controls"><button class="btn primary">Check Answers</button><button type="reset" class="btn secondary">Clear Answers</button></div>
      <p class="callout" id="dnaCheckStatus" role="status" tabindex="-1" hidden></p>
    </form>`;
}

function normalizeDnaAnswer(value){
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function initDnaPractice(container){
  container.innerHTML = dnaPracticeMarkup();
  const form = container.querySelector("form");
  const status = form.querySelector("#dnaCheckStatus");
  const entries = [
    ...DNA_CELL_LABELS.map(([answer, alternatives],i)=>[`dna-cell-${i+1}`,answer,alternatives]),
    ...DNA_TRANSLATION_LABELS.map(([, answer, alternatives],i)=>[`dna-translation-${i+1}`,answer,alternatives]),
    ...DNA_SEQUENCE_ANSWERS.map((answer,i)=>[`dna-codon-${i+1}`,answer]),
    ...DNA_AMINO_ANSWERS.map((answer,i)=>[`dna-amino-${i+1}`,answer])
  ];
  const fields = entries.map(([id,answer,alternatives=[]])=>({
    input:form.querySelector(`#${id}`),
    feedback:form.querySelector(`#${id}-feedback`),
    accepted:[answer,...alternatives].map(normalizeDnaAnswer),
    answer
  }));

  function clearFeedback({input,feedback}){
    delete input.dataset.result;
    input.removeAttribute("aria-invalid");
    feedback.textContent = "";
  }

  for(const button of form.querySelectorAll("[data-dna-target]")){
    button.addEventListener("click",()=>form.querySelector(`#${button.dataset.dnaTarget}`).focus());
  }
  for(const field of fields){
    field.input.addEventListener("input",()=>{
      clearFeedback(field);
      status.hidden = true;
    });
  }
  form.addEventListener("reset",()=>{
    fields.forEach(clearFeedback);
    status.hidden = true;
  });
  form.addEventListener("submit",event=>{
    event.preventDefault();
    let correct = 0;
    let blank = 0;
    for(const {input,feedback,accepted,answer} of fields){
      const value = normalizeDnaAnswer(input.value);
      if(!value){
        blank++;
        input.dataset.result = "blank";
        input.removeAttribute("aria-invalid");
        feedback.textContent = "Unanswered";
      }else if(accepted.includes(value)){
        correct++;
        input.dataset.result = "correct";
        input.removeAttribute("aria-invalid");
        feedback.textContent = "Correct";
      }else{
        input.dataset.result = "incorrect";
        input.setAttribute("aria-invalid","true");
        feedback.textContent = `Correct answer: ${answer}`;
      }
    }
    status.textContent = `${correct} of ${fields.length} correct.${blank?` ${blank} unanswered.`:""}`;
    status.hidden = false;
    status.focus();
  });
}
