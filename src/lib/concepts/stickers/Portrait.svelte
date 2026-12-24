<div class="portrait">
	<div class="sticker">
		<div class="sun"></div>
		<img class="sal" src="/sticker.webp" alt="Sal in his lavender hoodie and round glasses, giving a peace sign" width="1254" height="1254" fetchpriority="high" />
	</div>
	<svg class="marks" viewBox="0 0 540 460" fill="none" stroke="#1b191e" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<g stroke-width="3.8">
			<path d="M66 110C69 144 77 156 105 161C76 165 67 178 63 206C59 175 51 164 25 160C52 153 61 142 66 110Z" fill="#ffdb4f"/>
			<path d="M109 84Q112 109 129 111Q111 114 109 134Q106 115 89 111Q107 107 109 84Z" fill="#fffdf7"/>
			<path d="M470 336Q473 367 497 371Q473 375 470 404Q466 376 441 371Q465 367 470 336Z" fill="#78d8ba"/>
			<path d="M499 310Q500 328 512 329Q500 331 499 347Q497 331 485 329Q498 327 499 310Z" fill="#fffdf7" stroke-width="2.8"/>
		</g>
		<g class="heart" stroke-width="4" transform="rotate(13 444 91)">
			<path d="M445 125C428 112 397 96 400 74C402 54 430 44 445 70C458 45 487 53 488 75C490 97 457 119 445 125Z" fill="#1b191e" stroke="white" stroke-width="13"/>
			<path d="M445 125C428 112 397 96 400 74C402 54 430 44 445 70C458 45 487 53 488 75C490 97 457 119 445 125Z" fill="#ff829e"/>
			<path d="M410 77Q411 68 420 66" stroke="white" stroke-width="5"/>
		</g>
		<g stroke-width="5">
			<path d="M444 192L459 169M458 203L490 188M463 217L485 218"/>
		</g>
		<g class="code" transform="rotate(-12 105 350)" stroke-width="4">
			<path d="M53 311H151Q164 311 164 324V367Q164 378 151 378H123L107 395Q102 401 102 393V378H53Q40 378 40 365V324Q40 311 53 311Z" fill="#1b191e" stroke="white" stroke-width="13"/>
			<path d="M53 311H151Q164 311 164 324V367Q164 378 151 378H123L107 395Q102 401 102 393V378H53Q40 378 40 365V324Q40 311 53 311Z" fill="#94d5ff"/>
			<path d="M78 332L63 344L78 356M126 332L141 344L126 356M109 326L94 362" stroke-width="6"/>
		</g>
	</svg>
</div>

<style>
	.portrait {
		position: relative;
		aspect-ratio: 540/460;
		width: 105%;
		left: -1%;
		isolation: isolate;
	}
	.sticker {
		position: absolute;
		inset: 0;
	}
	.sun {
		position: absolute;
		inset: 7% 13% 5% 13%;
		border-radius: 50%;
		background: #ffda56;
		overflow: hidden;
	}
	.sun::after {
		content: '';
		position: absolute;
		inset: 0;
		background-image: radial-gradient(#fc9f26 18%, transparent 20%);
		background-size: 7px 7px;
		mask-image: linear-gradient(135deg, transparent 35%, black 70%);
		transform: rotate(7deg);
	}
	.sal {
		position: absolute;
		width: 76%;
		height: auto;
		top: 2%;
		left: 13.5%;
		transform: rotate(-6deg);
		filter: drop-shadow(0 5px 0 #211d28) drop-shadow(0 8px 10px #38221917);
		transition: transform .42s cubic-bezier(.15, .95, .35, 1.65);
	}
	.portrait:hover .sal { transform: rotate(-2deg) translateY(-2%); }
	.marks {
		position: absolute;
		width: 100%;
		height: 100%;
		inset: 0;
		overflow: visible;
	}
	.heart, .code { filter: drop-shadow(0 3px 1px #211d2840); }
	.portrait:hover .heart {
		transform-origin: 444px 91px;
		animation: pop .5s ease-in-out;
	}
	@keyframes pop {
		0%, 100% { scale: 1; }
		40% { scale: 1.13; }
	}
</style>
