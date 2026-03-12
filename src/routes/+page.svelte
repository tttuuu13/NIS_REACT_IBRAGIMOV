<script>
  import { questions } from '$lib/questions.js';
  import { generateResumePDF } from '$lib/pdfGenerator.js';

  let currentStep = 0;
  let answers = Array(questions.length).fill('');
  let isGenerating = false;
  let generatedResume = null;
  let error = null;
  let showIntro = true;
  let isDownloading = false;

  function focusEl(el) {
    setTimeout(() => el.focus(), 50);
  }

  let loadingText = 'Crafting your resume';
  const loadingPhrases = [
    'Analysing your experience',
    'Shaping your narrative',
    'Polishing your achievements',
    'Structuring your career story',
    'Adding the finishing touches',
  ];
  let phraseIndex = 0;

  $: currentQuestion = questions[currentStep];
  $: isLastQuestion = currentStep === questions.length - 1;

  function startJourney() {
    error = null;
    showIntro = false;
    currentStep = 0;
  }

  function nextStep() {
    if (currentStep < questions.length - 1) {
      currentStep++;
    } else {
      generateResume();
    }
  }

  function prevStep() {
    if (currentStep > 0) currentStep--;
  }

  function handleKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey && questions[currentStep]?.type === 'text') {
      e.preventDefault();
      nextStep();
    }
  }

  async function generateResume() {
    isGenerating = true;
    error = null;

    const phraseInterval = setInterval(() => {
      phraseIndex = (phraseIndex + 1) % loadingPhrases.length;
      loadingText = loadingPhrases[phraseIndex];
    }, 2200);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: questions.map(q => q.question),
          answers,
        }),
      });

      const data = await response.json();
      clearInterval(phraseInterval);

      if (data.error) {
        error = data.error;
        isGenerating = false;
        return;
      }

      generatedResume = data.resume;
      isGenerating = false;
    } catch (err) {
      clearInterval(phraseInterval);
      error = err.message || 'Something went wrong. Please try again.';
      isGenerating = false;
    }
  }

  async function downloadPDF() {
    if (!generatedResume) return;
    isDownloading = true;
    try {
      await generateResumePDF(generatedResume);
    } catch (err) {
      error = 'PDF generation failed: ' + err.message;
    }
    isDownloading = false;
  }

  function restart() {
    currentStep = 0;
    answers = Array(questions.length).fill('');
    generatedResume = null;
    isGenerating = false;
    error = null;
    showIntro = true;
  }
</script>

<svelte:head>
  <title>AI Resume Builder</title>
  <meta name="description" content="Generate a professional resume with AI" />
</svelte:head>

<div class="min-h-screen flex flex-col">
  <div class="fixed inset-0 pointer-events-none overflow-hidden">
    <div class="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.03]"
         style="background: radial-gradient(circle, #c9a96e 0%, transparent 70%); transform: translate(30%, -30%)"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
         style="background: radial-gradient(circle, #4a7c59 0%, transparent 70%); transform: translate(-30%, 30%)"></div>
  </div>

  <header class="relative z-10 px-8 py-6 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-ink rounded-lg flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e2c99a" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      </div>
      <span class="font-display text-lg text-ink">Resume<em class="text-gold">AI</em></span>
    </div>

    {#if !showIntro && !isGenerating && !generatedResume}
      <div class="flex items-center gap-2">
        {#each questions as _, i}
          <div class="progress-dot {i === currentStep ? 'bg-gold w-5' : i < currentStep ? 'bg-gold/60' : 'bg-ink/15'}"></div>
        {/each}
      </div>
    {/if}

    {#if generatedResume}
      <button on:click={restart} class="btn-ghost text-sm">↺ Start over</button>
    {/if}
  </header>

  <main class="relative z-10 flex-1 flex items-center justify-center px-6 py-12">

    {#if showIntro}
      <div class="w-full max-w-xl animate-fade-up">
        <div class="mb-12 text-center">
          <p class="section-label mb-4">AI-Powered</p>
          <h1 class="font-display text-5xl md:text-6xl text-ink leading-tight mb-4">
            Your story,<br/><em class="shimmer-text">perfectly told.</em>
          </h1>
          <p class="text-ink-muted font-body text-lg leading-relaxed max-w-md mx-auto">
            Answer a few questions. Get a beautifully crafted, professional resume — generated by Mistral AI and exported as a polished PDF.
          </p>
        </div>

        <div class="card-elevated p-8 space-y-5">
          {#if error}
            <div class="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-body">
              {error}
            </div>
          {/if}
          <button on:click={startJourney} class="btn-primary w-full text-center text-base">
            Begin building my resume →
          </button>
        </div>

        <div class="mt-8 grid grid-cols-3 gap-4 text-center">
          {#each [['9', 'Questions'], ['~2min', 'To complete'], ['PDF', 'Output']] as [val, label]}
            <div class="p-4 rounded-xl bg-white/40 border border-gold/15">
              <div class="font-display text-2xl text-ink">{val}</div>
              <div class="section-label mt-1">{label}</div>
            </div>
          {/each}
        </div>
      </div>

    {:else if !isGenerating && !generatedResume}
      <div class="w-full max-w-2xl animate-fade-up">
        <div class="flex items-center justify-between mb-8">
          <span class="section-label">Question {currentStep + 1} of {questions.length}</span>
          <div class="w-48 h-1 bg-ink/10 rounded-full overflow-hidden">
            <div
              class="h-full bg-gold rounded-full transition-all duration-700 ease-out"
              style="width: {((currentStep + 1) / questions.length) * 100}%"
            ></div>
          </div>
        </div>

        <div class="card-elevated p-8 md:p-10">
          <h2 class="font-display text-3xl md:text-4xl text-ink leading-snug mb-2">
            {currentQuestion.question}
          </h2>

          {#if currentQuestion.hint}
            <p class="text-ink-muted text-sm font-body mb-6">{currentQuestion.hint}</p>
          {:else}
            <div class="mb-6"></div>
          {/if}

          {#key currentStep}
            {#if currentQuestion.type === 'text'}
              <input
                use:focusEl
                type="text"
                bind:value={answers[currentStep]}
                placeholder={currentQuestion.placeholder}
                class="input-field text-base"
                on:keydown={handleKeydown}
              />
            {:else}
              <textarea
                use:focusEl
                bind:value={answers[currentStep]}
                placeholder={currentQuestion.placeholder}
                rows="5"
                class="input-field text-base leading-relaxed"
              ></textarea>
            {/if}
          {/key}

          <div class="flex items-center justify-between mt-6">
            <button
              on:click={prevStep}
              disabled={currentStep === 0}
              class="btn-ghost text-sm disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Back
            </button>

            <div class="flex gap-3">
              {#if !answers[currentStep]?.trim()}
                <button
                  on:click={nextStep}
                  class="px-5 py-2.5 text-sm text-ink-muted border border-dashed border-ink/20 rounded-xl hover:border-ink/40 transition-colors font-body"
                >
                  Skip →
                </button>
              {/if}
              <button on:click={nextStep} class="btn-primary text-sm">
                {isLastQuestion ? '✦ Generate Resume' : 'Continue →'}
              </button>
            </div>
          </div>
        </div>

        <p class="text-center text-xs text-ink-muted mt-4 font-body">
          {currentQuestion.type === 'text' ? 'Press Enter to continue' : 'Shift+Enter for new line'}
        </p>
      </div>

    {:else if isGenerating}
      <div class="w-full max-w-md text-center animate-fade-in">
        <div class="flex justify-center mb-10">
          <div class="relative w-20 h-20">
            <div class="absolute inset-0 rounded-full border-2 border-gold/20"></div>
            <div class="absolute inset-0 rounded-full border-2 border-transparent border-t-gold animate-spin"></div>
            <div class="absolute inset-3 rounded-full border border-gold/10 animate-pulse-soft"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <span class="text-gold text-lg">✦</span>
            </div>
          </div>
        </div>
        <h2 class="font-display text-3xl text-ink mb-3">{loadingText}<span class="animate-pulse-soft">...</span></h2>
        <p class="text-ink-muted font-body">Mistral AI is working its magic. This takes about 15–30 seconds.</p>
        <div class="mt-10 flex flex-col gap-2">
          {#each loadingPhrases as phrase, i}
            <div class="flex items-center gap-3 px-5 py-3 rounded-xl {phraseIndex === i ? 'bg-gold/10 border border-gold/30' : 'opacity-30'} transition-all duration-500">
              <span class="text-gold text-sm">{phraseIndex === i ? '◆' : '◇'}</span>
              <span class="text-sm font-body text-ink-soft">{phrase}</span>
            </div>
          {/each}
        </div>
      </div>

    {:else if generatedResume}
      <div class="w-full max-w-3xl animate-fade-up">
        <div class="text-center mb-10">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-sage/10 border border-sage/30 rounded-full mb-4">
            <span class="w-2 h-2 bg-sage rounded-full animate-pulse-soft"></span>
            <span class="section-label text-sage">Resume ready</span>
          </div>
          <h2 class="font-display text-4xl text-ink mb-2">Looking great, {generatedResume.name?.split(' ')[0]}!</h2>
          <p class="text-ink-muted font-body">Your AI-generated resume is ready to download.</p>
        </div>

        <div class="card-elevated p-8 md:p-10 mb-6">
          <div class="border-b border-gold/20 pb-6 mb-6">
            <h1 class="font-display text-3xl text-ink">{generatedResume.name}</h1>
            <p class="text-gold font-body italic mt-1">{generatedResume.title}</p>
            {#if generatedResume.contact}
              <div class="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                {#each Object.entries(generatedResume.contact).filter(([,v]) => v) as [key, val]}
                  <span class="text-xs text-ink-muted font-body">{val}</span>
                {/each}
              </div>
            {/if}
          </div>

          {#if generatedResume.summary}
            <div class="mb-6">
              <p class="section-label mb-2">Summary</p>
              <p class="text-ink-soft font-body text-sm leading-relaxed italic">{generatedResume.summary}</p>
            </div>
          {/if}

          {#if generatedResume.experience?.length}
            <div class="mb-6">
              <p class="section-label mb-3">Experience</p>
              <div class="space-y-4">
                {#each generatedResume.experience.slice(0, 2) as exp}
                  <div>
                    <div class="flex justify-between items-start">
                      <div>
                        <span class="font-body font-semibold text-sm text-ink">{exp.role}</span>
                        <span class="text-ink-muted text-sm"> · {exp.company}</span>
                      </div>
                      <span class="text-xs text-gold font-mono whitespace-nowrap ml-4">{exp.period}</span>
                    </div>
                    {#if exp.achievements?.[0]}
                      <p class="text-xs text-ink-muted mt-1 font-body">• {exp.achievements[0]}</p>
                    {/if}
                  </div>
                {/each}
                {#if generatedResume.experience.length > 2}
                  <p class="text-xs text-gold font-body">+ {generatedResume.experience.length - 2} more roles in PDF</p>
                {/if}
              </div>
            </div>
          {/if}

          {#if generatedResume.skills?.technical?.length}
            <div>
              <p class="section-label mb-2">Skills</p>
              <div class="flex flex-wrap gap-2">
                {#each [...(generatedResume.skills.technical || []), ...(generatedResume.skills.soft || [])].slice(0, 8) as skill}
                  <span class="px-3 py-1 bg-cream-dark border border-gold/20 rounded-full text-xs font-body text-ink-soft">{skill}</span>
                {/each}
              </div>
            </div>
          {/if}
        </div>

        {#if error}
          <div class="px-4 py-3 mb-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-body">{error}</div>
        {/if}

        <div class="flex gap-4">
          <button
            on:click={downloadPDF}
            disabled={isDownloading}
            class="btn-primary flex-1 text-base text-center flex items-center justify-center gap-2"
          >
            {#if isDownloading}
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Generating PDF...
            {:else}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download PDF Resume
            {/if}
          </button>
          <button on:click={restart} class="btn-ghost">New resume</button>
        </div>

        <p class="text-center text-xs text-ink-muted mt-4 font-body">
          PDF includes full experience, education, skills, certifications & projects.
        </p>
      </div>
    {/if}

  </main>

  <footer class="relative z-10 py-6 text-center">
    <p class="text-xs text-ink-muted/50 font-body">Powered by Mistral AI · Built with SvelteKit</p>
  </footer>
</div>
