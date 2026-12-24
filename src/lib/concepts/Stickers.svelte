<script lang="ts">
	import { ArrowUpRight, ArrowUp, Check, CodeXml, Copy, Mail, Plus, Star, X, MapPin } from '@lucide/svelte';
	import { tick } from 'svelte';
	import { projects, email, github, tavernStats, type Project } from '#lib/projects.js';
	import flower from '#lib/assets/favicon.svg';
	import Portrait from './stickers/Portrait.svelte';
	import ProjectArt from './stickers/ProjectArt.svelte';

	const [tavern, oni, ...otherProjects] = projects;
	let modal: HTMLDialogElement;
	let reading = $state<'about' | 'contact' | Project>('about');
	let copied = $state(false);

	async function open(content: typeof reading) {
		reading = content;
		copied = false;
		await tick();
		if (!modal.open) modal.showModal();
		else modal.querySelector('button')?.focus();
		modal.scrollTop = 0;
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email);
			copied = true;
		} catch {
			const address = modal.querySelector('[href^="mailto"]');
			if (address) window.getSelection()?.selectAllChildren(address);
		}
	}
</script>

<div class="stickers" id="about">
	<header>
		<a class="logo" href="#about" aria-label="Sal, home"><img src={flower} alt="" />sal.</a>
		<nav aria-label="Main">
			<a href="#about">About</a>
			<a href="#projects">Projects</a>
			<a href="#expertise">Expertise</a>
			<button class="pill contact" onclick={() => open('contact')}>Let’s talk <ArrowUpRight size={19} strokeWidth={2.2}/></button>
		</nav>
	</header>

	<main>
		<section class="hero" aria-labelledby="hey">
			<div class="intro">
				<div class="facts">
					<MapPin size={17} strokeWidth={2.3} />
					<span>France</span>
					<span aria-hidden="true" class="dot"></span>
					<span>he/him</span>
				</div>
				<h1 id="hey">Hey, I’m <span>Sal<svg viewBox="0 0 170 26" preserveAspectRatio="none" fill="none" aria-hidden="true">
					<path d="M5 19Q76 -1 162 9M24 24Q82 12 147 16" stroke="#ad8af3" stroke-width="8" stroke-linecap="round"/>
				</svg></span>!</h1>
				<p>I build, run, break, and fix <button class="project-link" aria-haspopup="dialog" onclick={() => open(tavern)}>{tavern.name}</button>, an AI roleplay platform with {tavernStats.users} users. I’m also building <button class="project-link" style:--highlight={oni.color} aria-haspopup="dialog" onclick={() => open(oni)}>{oni.name}</button>, my open-source fork of SillyTavern.</p>
				<p>After work, it’s anime and manga.</p>
				<div class="actions">
					<button class="pill black" onclick={() => open('about')}>More about me <Plus size={19} strokeWidth={2.4}/></button>
					<a class="pill github" href={github} target="_blank" rel="noreferrer">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M12 .5a12 12 0 0 0-3.8 23.39c.6.1.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.1-.74.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.31-5.46-1.34-5.46-5.94 0-1.31.47-2.38 1.24-3.22-.12-.31-.53-1.53.12-3.18 0 0 1.01-.32 3.3 1.24A11.5 11.5 0 0 1 12 6.29c1.02 0 2.04.14 3 .41 2.29-1.56 3.3-1.24 3.3-1.24.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.82 1.11.82 2.24v3.28c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"/>
						</svg>GitHub<ArrowUpRight size={17} strokeWidth={2.2}/>
					</a>
				</div>
			</div>
			<div class="art"><Portrait /></div>
		</section>

		<section id="projects">
			<h2 class="section-title">
				<svg width="37" height="38" viewBox="0 0 40 40" fill="none" stroke="#19191d" stroke-linejoin="round" stroke-width="2.3" aria-hidden="true">
					<path d="M15 2 22 1 23 14 33 5 38 11 27 19 39 22 37 29 24 25 29 37 22 39 18 27 11 37 5 32 13 22 1 21 2 13 15 16Z" fill="#ff9276"/>
				</svg>
				My projects
			</h2>
			<div class="projects-list">
				<button class="project featured" style:--color={tavern.color} aria-haspopup="dialog" onclick={() => open(tavern)}>
					<span class="icon"><ArrowUpRight size={20} strokeWidth={2.4}/></span>
					<span class="ribbon"><Star size={18} fill="#ffda59" strokeWidth={2.2}/> Main project</span>
					<span class="artwork"><ProjectArt id={tavern.id}/></span>
					<span class="label">{tavern.name}</span>
					<span class="story">I started it to learn TypeScript. <br/>That’s still on the to-do list.</span>
					<span class="numbers">
						<span><b>{tavernStats.users}</b>users</span>
						<span><b>{tavernStats.characters}</b>characters</span>
						<span><b>{tavernStats.messagesPerDay}</b>messages/day</span>
					</span>
				</button>
				<button class="project oni" style:--color={oni.color} aria-haspopup="dialog" onclick={() => open(oni)}>
					<span class="icon"><ArrowUpRight size={20} strokeWidth={2.4}/></span>
					<span class="artwork"><ProjectArt id={oni.id}/></span>
					<span class="oni-copy">
						<span class="source"><CodeXml size={18} strokeWidth={2.5}/> {oni.type}</span>
						<span class="label">{oni.name}</span>
						<span class="type">AI roleplay you can host yourself.</span>
					</span>
				</button>
				{#each otherProjects as project}
					<button class="project" style:--color={project.color} aria-haspopup="dialog" onclick={() => open(project)}>
						<span class="icon"><ArrowUpRight size={20} strokeWidth={2.4}/></span>
						<span class="artwork"><ProjectArt id={project.id}/></span>
						<span class="label">{project.name}</span>
						<span class="type">{project.type}</span>
					</button>
				{/each}
			</div>
		</section>

		<section id="expertise">
			<h2 class="section-title">
				<svg viewBox="0 0 40 40" fill="#c4b1ff" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true">
					<path d="M20 1C22 14 26 18 39 20C26 22 22 26 20 39C18 26 14 22 1 20C14 18 18 14 20 1Z"/>
				</svg>
				My expertise
			</h2>
			<div class="skills">
				<div>
					<h3 style="--highlight:#ffe588">Agentic coding</h3>
					<p>I design the architecture and direct coding agents through most of the implementation. I even built them a CLI to manage my tasks in KyaraHQ.</p>
				</div>
				<div>
					<h3 style="--highlight:#98e2ca">Infrastructure</h3>
					<p>I self-host Character Tavern on Hetzner. I manage the databases, run deployments through GitHub Actions, and keep {tavernStats.messagesPerDay} messages a day flowing.</p>
				</div>
				<div>
					<h3 style="--highlight:#ffb9cf">AI integration</h3>
					<p>I integrate proprietary and open-source AI models into chat apps. As Character Tavern grew, I cut daily inference costs from about €630 to €460.</p>
				</div>
			</div>
		</section>
	</main>
	<footer>
		<a href={'mailto:' + email}>{email} <ArrowUpRight size={17} /></a>
		<a href="#about">Back to top <ArrowUp size={17}/></a>
	</footer>
</div>

<dialog bind:this={modal} aria-labelledby="dialog-title" closedby="any">
	<button class="close" aria-label="Close" onclick={() => modal.close()}><X size={20}/></button>
	{#if reading === 'about'}
		<div class="dialog-art" style="--color:#c4b1ff"><img src="/sal-pfp.png" loading="lazy" alt="Sal giving a peace sign in a lavender hoodie" /></div>
		<h2 id="dialog-title">A little more about me</h2>
		<p>I’m a solo developer in France and the founder of Kyaralabs. I work in French and English. I got my start in system administration, DevOps and security, and I fund my projects myself.</p>
		<p>I specialize in agentic coding, infrastructure, and integrating proprietary and open-source AI models. If a button breaks, I’m also the support department.</p>
		<p>I want it to be as easy to leave Character Tavern as it is to join. You can start chatting without an API key, then download your characters and chats in a format that works with SillyTavern.</p>
		<button class="pill black" onclick={() => open('contact')}>Let’s talk <ArrowUpRight size={18}/></button>
	{:else if reading === 'contact'}
		<div class="dialog-art" style="--color:#ffdc63"><Mail size={50} strokeWidth={1.6}/></div>
		<h2 id="dialog-title">Let’s talk</h2>
		<p>Working on an AI product? I can help you set up coding agents, run your own infrastructure, integrate AI models, or cut inference costs.</p>
		<p>Write to me in English or French.</p>
		<div class="mail">
			<a href={'mailto:' + email}>{email}</a>
			<button onclick={copyEmail} aria-label={copied ? 'Copied' : 'Copy email address'} title={copied ? 'Copied' : 'Copy email address'}>
				{#if copied}<Check size={19}/>{:else}<Copy size={19}/>{/if}
			</button>
		</div>
	{:else}
		<div class="dialog-art" style:--color={reading.color}><div><ProjectArt id={reading.id}/></div></div>
		<h2 id="dialog-title">{reading.name}</h2>
		<p>{reading.description}</p>
		{#if reading.id === tavern.id}
			<div class="memory">
				<div><ProjectArt id="memory" /></div>
				<p>{reading.detail}</p>
			</div>
		{:else}
			<p>{reading.detail}</p>
		{/if}
		<div class="tools">{#each reading.tools as tool}<span>{tool}</span>{/each}</div>
		{#if reading.link}<a class="pill black" href={reading.link} target="_blank" rel="noreferrer">{reading.label}<ArrowUpRight size={18}/></a>{/if}
	{/if}
</dialog>

<style>
	.stickers, dialog {
		--ink: #1b1a1e;
		--paper: #fffcf6;
		color: var(--ink);
		background: var(--paper);
		font-family: 'DM Sans Variable', sans-serif;
	}
	.stickers {
		--width: 1140px;
		min-height: 100svh;
		padding: 0 clamp(24px, 7.6vw, 150px) 36px;
		overflow: clip;
	}
	header, main, footer { max-width: var(--width); margin-inline: auto; }
	header, footer, nav, .facts, .actions, .mail { display: flex; align-items: center; }
	header, footer { justify-content: space-between; }
	header { padding-top: 32px; }
	button { border: 0; padding: 0; background: none; color: inherit; }
	a { text-decoration: none; color: inherit; }
	.logo {
		display: flex;
		align-items: center;
		font-size: 41px;
		font-weight: 950;
		line-height: 1;
		letter-spacing: -.08em;
		gap: 7px;
	}
	.logo img { width: 46px; transition: transform .42s ease; }
	.logo:hover img { transform: rotate(60deg); }
	nav { gap: clamp(24px, 3.1vw, 48px); font-weight: 670; font-size: 16px; }
	nav a { position: relative; letter-spacing: -.025em; }
	nav a::after {
		content: '';
		position: absolute;
		left: -3%;
		bottom: -5px;
		height: 5px;
		width: 106%;
		border-radius: 95% 44% 95% 42%;
		background: #b498fc;
		transform: rotate(-2deg) scaleX(0);
		transition: transform .24s;
	}
	nav a:first-child::after, nav a:hover::after { transform: rotate(-2deg) scaleX(1); }
	.pill {
		display: inline-flex;
		white-space: nowrap;
		align-items: center;
		justify-content: center;
		gap: 10px;
		min-height: 50px;
		padding: 0 22px;
		border: 2px solid var(--ink);
		border-radius: 40px;
		letter-spacing: -.02em;
		font-weight: 720;
		font-size: 16px;
		transition: background .2s, color .2s, box-shadow .2s, transform .2s;
	}
	.pill.contact { background: #ffda59; min-height: 45px; padding: 0 19px; gap: 8px; box-shadow: 2px 3px var(--ink); }
	.pill.black { background: var(--ink); color: white; }
	.github { gap: 8px; }
	.hero {
		display: grid;
		grid-template-columns: 1.05fr 1fr;
		gap: 3%;
		align-items: center;
		margin: clamp(54px, 5.2vw, 88px) auto clamp(48px, 4vw, 68px);
	}
	.intro { padding-bottom: 5px; }
	.facts { gap: 7px; font-size: 16px; font-weight: 580; letter-spacing: -.02em; }
	.facts .dot { width: 4px; height: 4px; border-radius: 50%; background: currentColor; margin: 0 6px; }
	h1, h2, p { margin: 0; }
	h1 {
		font-size: clamp(60px, 7.6vw, 104px);
		line-height: 1.04;
		font-weight: 870;
		letter-spacing: -.073em;
		word-spacing: .03em;
		margin: 16px 0 29px -.045em;
		white-space: nowrap;
	}
	h1 span { position: relative; }
	h1 svg { position: absolute; width: 110%; height: .22em; bottom: -.012em; left: 0; overflow: visible; }
	.intro p {
		max-width: 24em;
		font-size: clamp(18px, 1.52vw, 21px);
		line-height: 1.53;
		font-weight: 460;
		color: #38363d;
		letter-spacing: -.022em;
	}
	.project-link, .skills h3 {
		background: linear-gradient(transparent 62%, var(--highlight, #ffe588) 62% 91%, transparent 91%);
	}
	.project-link { color: var(--ink); font-weight: 750; letter-spacing: inherit; }
	.project-link:hover { background: var(--highlight, #ffe588); }
	.intro p + p { margin-top: 9px; }
	.actions { margin-top: 32px; gap: 14px; }
	#projects, #expertise { scroll-margin-top: 40px; }
	h2 {
		font-size: clamp(30px, 2.75vw, 39px);
		letter-spacing: -.058em;
		font-weight: 800;
		line-height: 1.1;
		display: flex;
		gap: 14px;
		align-items: center;
	}
	h2 svg { width: 1em; }
	.section-title { margin-bottom: 26px; }
	footer a {
		display: flex;
		align-items: center;
		gap: 6px;
		font-weight: 680;
		letter-spacing: -.02em;
		font-size: 16px;
		padding: 8px 0;
	}
	footer a:hover { text-decoration: underline; text-underline-offset: .3em; }
	.projects-list {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(16px, 2vw, 26px);
	}
	.project {
		container-type: inline-size;
		background: var(--color);
		border: 2px solid var(--ink);
		box-shadow: 3px 4px 0 var(--ink);
		border-radius: 22px;
		position: relative;
		text-align: center;
		transition: box-shadow .25s, transform .25s;
	}
	.icon, .close, .mail button {
		display: grid;
		place-items: center;
		width: 39px;
		height: 39px;
		border-radius: 50%;
		border: 2px solid var(--ink);
		background: var(--paper);
		position: absolute;
		top: 17px;
		right: 17px;
	}
	.artwork { display: block; width: 49%; margin: 11% auto 4%; transition: transform .34s cubic-bezier(.15,.95,.35,1.55); }
	.project .label, .project .type { display: block; }
	.project .label { font-size: clamp(16px, 8.6cqw, 26px); letter-spacing: -.051em; font-weight: 820; line-height: 1.15; }
	.project .type { font-size: clamp(13px, 6.3cqw, 16px); font-weight: 530; margin: 5px 0 9%; letter-spacing: -.02em; }
	.featured { grid-area: span 2 / span 2; }
	.ribbon {
		position: absolute;
		top: 20px;
		left: 21px;
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 14px;
		font-weight: 720;
		letter-spacing: -.02em;
	}
	.featured .artwork { width: 38%; margin: 9% auto 3%; }
	.featured .label { font-size: clamp(27px, 7.3cqw, 42px); }
	.story { display: block; font-size: clamp(15px, 3.8cqw, 18px); font-weight: 510; line-height: 1.38; letter-spacing: -.02em; margin: 9px 5% 0; }
	.numbers {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		margin: 5% 5% 6%;
		padding-top: 4%;
		border-top: 1.5px dashed #1b1a1e75;
		font-size: clamp(12px, 3.1cqw, 16px);
		font-weight: 550;
		letter-spacing: -.025em;
	}
	.numbers b { display: block; font-size: clamp(21px, 6cqw, 34px); font-weight: 820; letter-spacing: -.05em; }
	.numbers span + span { border-left: 1px solid #1b1a1e44; }
	.oni {
		grid-column: span 2;
		display: flex;
		align-items: center;
		text-align: left;
	}
	.oni .artwork { width: 32%; margin: 8% 5%; }
	.oni-copy { width: 49%; }
	.oni .source {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: clamp(12px, 3cqw, 15px);
		font-weight: 700;
		letter-spacing: -.02em;
	}
	.oni .label { font-size: clamp(24px, 6.6cqw, 36px); margin-block: 2% 3%; }
	.oni .type { margin: 0; font-size: clamp(14px, 3.5cqw, 18px); text-wrap: balance; }
	#expertise { margin-top: clamp(48px, 5vw, 74px); }
	.skills { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(24px, 4vw, 60px); }
	.skills h3 {
		width: fit-content;
		margin: 0 0 9px;
		font-size: clamp(21px, 1.8vw, 25px);
		font-weight: 790;
		letter-spacing: -.04em;
	}
	.skills p {
		font-size: clamp(16px, 1.3vw, 18px);
		line-height: 1.54;
		letter-spacing: -.015em;
		color: #38363d;
		text-wrap: pretty;
	}
	footer { margin-top: 62px; padding-top: 21px; border-top: 1px solid #1b191e36; }
	dialog {
		width: min(530px, 92vw);
		max-height: 86dvh;
		border: 2px solid var(--ink);
		box-shadow: 5px 6px 0 var(--ink);
		border-radius: 24px;
		padding: 0 clamp(22px, 5vw, 38px) 34px;
		overscroll-behavior: contain;
	}
	dialog::backdrop { background: #17141f73; backdrop-filter: blur(5px); }
	.dialog-art {
		margin-inline: calc(clamp(22px, 5vw, 38px) * -1);
		margin-bottom: 30px;
		background: var(--color);
		height: 138px;
		display: grid;
		place-items: center;
		border-bottom: 2px solid var(--ink);
	}
	.dialog-art img { width: 99px; height: 99px; border: 4px solid white; transform: rotate(-8deg); }
	.dialog-art div { width: 118px; }
	dialog h2 { font-size: 32px; }
	dialog p { font-size: 17px; line-height: 1.55; margin: 14px 0; color: #39363c; letter-spacing: -.01em; }
	.memory { display: flex; align-items: center; gap: 16px; }
	.memory div { width: 17%; flex-shrink: 0; }
	.memory p { margin: 0; }
	dialog .pill { margin-top: 12px; }
	.tools, .mail { margin-top: 20px; gap: 8px; }
	.tools { display: flex; flex-wrap: wrap; margin-bottom: 8px; }
	.tools span { background: #ebe6df; font-size: 14px; font-weight: 650; padding: 5px 11px; border-radius: 24px; }
	.mail button { position: static; flex-shrink: 0; }
	.mail a { text-decoration: underline; text-underline-offset: 4px; font-size: clamp(16px, 4vw, 21px); font-weight: 680; }
	.close:hover, .mail button:hover { background: #dfd1ff; }
	@media(hover: hover) {
		.project:hover { box-shadow: 5px 7px 0 var(--ink); transform: translate(-2px, -3px); }
		.project:hover .artwork { transform: rotate(-6deg) scale(1.05); }
		.pill:hover { box-shadow: 3px 4px var(--ink); transform: translate(-1px,-2px); background: #c9b4ff; color: var(--ink); }
	}
	@media (max-width: 1060px) {
		.stickers { padding-inline: 5.8%; }
		.hero { gap: 2%; }
		.actions .pill { padding-inline: 16px; }
		.icon { width: 32px; height: 32px; right: 12px; top: 12px; }
		.intro p { font-size: 17px; }
	}
	@media (max-width: 790px) {
		.stickers { padding-inline: 6.4%; }
		header { padding-top: 21px; }
		.logo { font-size: 33px; gap: 3px; }
		.logo img { width: 37px; }
		nav { font-size: 15px; gap: 22px; }
		.pill.contact { min-height: 40px; padding-inline: 15px; font-size: 15px; }
		.hero { display: flex; flex-direction: column-reverse; gap: 25px; margin: 34px auto 58px; }
		.art { width: min(82vw, 350px); }
		.intro { text-align: center; }
		.facts, .actions { justify-content: center; }
		h1 { font-size: clamp(54px, 13.3vw, 84px); margin-block: 10px 24px; }
		.intro p { max-width: 26em; margin-inline: auto; text-wrap: pretty; }
		.actions { margin-top: 24px; gap: 12px; }
		.pill { font-size: 15px; padding-inline: 18px; min-height: 46px; gap: 8px; }
		.projects-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
		.featured .artwork { max-width: 180px; }
		.skills { grid-template-columns: 1fr; }
		.skills h3 { margin-bottom: 5px; }
		footer { margin-top: 48px; }
	}
	@media(max-width: 540px) {
		nav { gap: 16px; }
		nav a:first-child, nav a[href="#expertise"] { display: none; }
		.project { border-radius: 17px; }
		.projects-list { gap: 15px; }
		.icon { width: 27px; height: 27px; top: 8px; right: 8px; }
		.icon :global(svg) { width: 16px; }
		.artwork { margin-top: 16%; }
		.featured .artwork { margin-top: 13%; }
		.project:not(.featured, .oni) .label { font-size: clamp(13px, 9.5cqw, 21px); }
		.project:not(.oni) .type { font-size: clamp(11px, 7.8cqw, 15px); }
		.ribbon { top: 13px; left: 13px; font-size: 13px; }
		.numbers { margin-inline: 3%; }
		dialog { padding-bottom: 24px; }
		dialog h2 { font-size: 28px; }
		dialog p { font-size: 16px; line-height: 1.45; }
		.dialog-art { height: 108px; margin-bottom: 20px; }
		.dialog-art img { width: 83px; height: 83px; }
		.dialog-art div { width: 92px; }
		.memory { display: block; }
		.memory div { float: left; width: 57px; margin: 4px 12px 4px 0; }
		.section-title { margin-bottom: 20px; }
		h2 { font-size: 6.5vw; gap: 8px; }
		footer a { font-size: 14px; }
		footer { gap: 10px; flex-wrap: wrap; }
		.facts { font-size: 15px; }
		.pill { padding-inline: 15px; }
		.hero { margin: 35px auto 42px; gap: 20px; }
		.art { width: min(74vw, 290px); }
		.art :global(.portrait) { left: -2%; }
	}
	@media(max-width: 370px) {
		nav { gap: 11px; font-size: 14px; }
		.logo { font-size: 29px; }
		.logo img { width: 31px; }
		.pill.contact, .actions .pill { padding-inline: 10px; font-size: 14px; gap: 5px; }
		h1 { font-size: 13.3vw; }
		.actions { gap: 8px; }
		.intro p { font-size: 16px; }
	}
	@media(max-width: 540px) and (max-height: 740px) {
		.hero { margin-top: 21px; gap: 12px; }
		.art { width: min(60vw, 29svh); }
		.actions { margin-top: 16px; }
	}
	@media(max-width: 540px) and (max-height: 660px) {
		.hero { margin-top: 15px; }
		.intro p { line-height: 1.4; }
	}
</style>
