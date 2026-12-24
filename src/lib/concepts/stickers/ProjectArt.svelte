<script lang="ts">
	let { id }: { id: string } = $props();
</script>

<svg viewBox="0 0 180 170" fill="none" stroke="#1b191e" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" aria-hidden="true">
	{#if id === 'tavern'}
		<g transform="rotate(10 93 86)">
			<path fill="#1b191e" d="M92 29c38 0 67 22 67 58s-30 58-67 58q-14 0-26-4l-32 14q-4 2-3-4l4-29q-14-14-14-35c0-36 33-58 71-58Z" />
			<path fill="#fffdf4" d="M90 24c38 0 67 22 67 58s-30 58-67 58q-14 0-26-4l-32 14q-4 2-3-4l4-29q-14-14-14-35c0-36 33-58 71-58Z" />
			<path fill="#ffa8bf" d="M47 75 44 51q0-6 6-4l24 12q14-3 28 0l24-12q5-2 5 4l-3 25q8 11 5 21c-3 14-21 22-45 22s-44-8-46-22q-3-12 5-22Z"/>
			<path d="M66 81v7m44-7v7" stroke-width="7"/>
			<path d="M76 95q6 10 12 0 6 10 12 0" stroke-width="3"/>
			<path d="m55 93 7 1m53 0 7-1" stroke="#e45f82" stroke-width="5"/>
		</g>
		<path fill="#ffdb4f" d="M147 8q4 21 21 24-19 4-21 24-3-20-20-24 17-3 20-24Z" />
		<path d="M12 43 2 34m22-3-5-15" />
	{:else if id === 'memory'}
		<g transform="rotate(-13 92 87)">
			<path fill="#1b191e" d="M37 33H132L151 52V142Q151 150 143 150H37Q29 150 29 142V41Q29 33 37 33Z"/>
			<path fill="#8f78ec" d="M34 26H129L148 45V135Q148 143 140 143H34Q26 143 26 135V34Q26 26 34 26Z"/>
			<path d="M46 26H122V64Q122 71 115 71H53Q46 71 46 64Z" fill="#fffcf4"/>
			<path fill="#252127" stroke="none" d="M95 32h15v29H95z"/>
			<path fill="#e1d8ff" d="M43 143V96Q43 88 51 88H123Q131 88 131 96V143Z"/>
			<path d="M66 107v7m42-7v7" stroke-width="7"/>
			<path d="M80 119q7 8 14 0" stroke-width="3"/>
			<path d="M57 121h8m44 0h8" stroke="#f08fa9" stroke-width="5"/>
		</g>
		<path d="m31 8 8 17 20 1-15 13 4 20-18-11-18 9 5-19L4 23l19 1Z" fill="#ffdb4f"/>
		<path d="m143 26 7-15m4 24 16-9"/>
	{:else if id === 'era'}
		<g transform="rotate(7 90 90)">
			<path d="M82 84V12l-4 0" stroke-width="5"/>
			<path fill="#ff947c" d="M84 14q16-10 34-3t33-2l-5 32q-13 9-31 2T84 46Z"/>
			<path d="m39 124 5-42L34 71V53h18v12h17V53h18v18L78 82l4 42z" fill="#fffdf5" transform="translate(-19 20)"/>
			<path d="m39 124 5-42L34 71V53h18v12h17V53h18v18L78 82l4 42z" fill="#fffdf5" transform="translate(59 20)"/>
			<path fill="#fffdf5" d="m44 145 7-52-10-12V58h20v13h14V58h21v13h14V58h20v23l-11 12 8 52Z"/>
			<path d="M52 93h67m-51 49v-15a17 17 0 0 1 34 0v15" fill="#514982"/>
			<path d="M34 113v8m104-8v8" stroke-width="6"/>
			<path d="M10 144h150" stroke-width="5"/>
		</g>
		<path fill="#ffdb4f" d="M36 8q3 19 18 21-16 3-18 21-3-17-18-21 15-3 18-21Z" />
	{:else if id === 'oni'}
		<g transform="rotate(9 90 85)">
			{#each [true, false] as shadow}
				<path transform={shadow ? 'translate(3 5)' : undefined} fill={shadow ? '#1b191e' : '#fffdf5'} d="M90 146q-14 0-33-18-40-7-30-54l-5-47q-1-12 10-6l40 24q18-5 36 0l40-24q11-6 10 6l-5 47q10 47-30 54-19 18-33 18Z"/>
			{/each}
			<path d="m90 52 9 14-9 12-9-12Z" fill="#ff654d" stroke="none"/>
			{#each [1, -1] as side}
				<g transform="translate(90 0) scale({side} 1)">
					<path fill="#ff654d" stroke="none" d="M32 54 56 36 53 69ZM18 111q12-19 38-18l-6 9q-16-2-32 9Zm10 8q6-10 20-10l-6 8Z"/>
					<path d="M16 91q8-14 21-9" stroke-width="6"/>
				</g>
			{/each}
			<path fill="#1b191e" d="M84 101h12l-6 6Z"/>
			<path d="M79 115q6 5 11-2 5 7 11 2" stroke-width="3"/>
		</g>
		<path fill="#ffdb4f" d="M151 102q3 19 18 21-16 3-18 21-3-17-18-21 15-3 18-21Z"/>
		<path d="M15 37 4 28m19-4L18 10"/>
	{:else if id === 'hq'}
		<g transform="rotate(-9 90 85)">
			<rect x="44" y="119" width="97" height="34" rx="7" fill="#1b191e"/>
			<rect x="41" y="117" width="97" height="30" rx="7" fill="#b9bbda"/>
			<rect x="32" y="26" width="122" height="112" rx="15" fill="#1b191e"/>
			<rect x="28" y="21" width="122" height="112" rx="15" fill="#fffdf5"/>
			<rect x="41" y="34" width="96" height="68" rx="12" fill="#37446b"/>
			<path d="M65 57v9m34-4h13m-33 14q9 11 18 0" stroke="#acffeb" stroke-width="6"/>
			<path d="M53 75h7m52 0h7" stroke="#ff9da7" stroke-width="5"/>
			<circle cx="49" cy="117" r="5" fill="#81e7ba" stroke-width="3"/>
			<path d="M97 117h35" stroke-width="6"/>
		</g>
		<path fill="#ffdb4f" d="M28 11q3 19 18 21-16 3-18 21-3-17-18-21 15-3 18-21Z"/>
		<path d="m148 18 8-11m0 22 15-5"/>
	{/if}
</svg>

<style>
	svg { display: block; width: 100%; height: auto; overflow: visible; }
</style>
