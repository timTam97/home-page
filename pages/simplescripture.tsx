import React from "react";
import Head from "next/head";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";

import appIcon from "../public/simplescripture/app-icon.png";
import commentary from "../public/simplescripture/iphone-commentary.png";
import interlinear from "../public/simplescripture/iphone-interlinear.png";
import ipadDictionary from "../public/simplescripture/ipad-dictionary.png";
import library from "../public/simplescripture/iphone-library.png";
import reading from "../public/simplescripture/iphone-reading.png";
import readingOffline from "../public/simplescripture/iphone-reading-offline.png";
import search from "../public/simplescripture/iphone-search.png";
import wordStudy from "../public/simplescripture/iphone-word-study.png";
import styles from "../styles/SimpleScripture.module.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"] });

const PAGE_URL = "https://timsam.au/simplescripture";
const APP_STORE_URL =
    "https://apps.apple.com/app/simplescripture/id6830668465";
const GITHUB_URL = "https://github.com/timTam97/simplescripture";

const TITLE = "SimpleScripture: a simple Bible reader that works offline";
const DESCRIPTION =
    "The King James Version, commentary, and Greek and Hebrew study tools, all on your iPhone or iPad. Free, and it works offline.";

// Light only for now. Set this to true and the page follows the visitor's
// system setting, using the dark styles in SimpleScripture.module.css.
const DARK_MODE: boolean = false;

// The pinned phone only exists beside the text from this width up.
// Keep in step with the media queries in SimpleScripture.module.css.
const SIDE_BY_SIDE = "(min-width: 900px)";
const PHONE_SIZES = `${SIDE_BY_SIDE} 372px, 300px`;

const bundled = [
    ["King James Version", "The whole Bible, with the words of Christ in red."],
    [
        "Matthew Henry’s Concise Commentary",
        "Notes to read alongside the passage.",
    ],
    ["Strong’s dictionaries", "What the Greek and Hebrew words mean."],
    ["Robinson’s morphology", "The grammar of the Greek, in plain English."],
    [
        "Hebrew, Aramaic and Greek text",
        "The original words, from STEPBible’s data.",
    ],
];

type Feature = {
    id: string;
    title: string;
    body: string;
    image: StaticImageData;
    alt: string;
    // Which end of the screen to keep when a small display crops the phone.
    keep?: "bottom";
};

const features: Feature[] = [
    {
        id: "interlinear",
        title: "See the words behind each verse",
        body: "The Hebrew or Greek sits under the verse, with how to say each word and what it means. It is on when you first open the app. Turn off the extras in the reader’s menu and you have the plain King James text.",
        image: interlinear,
        alt: "John 3:16 in the app, with each Greek word underneath, how it is said, its meaning and its grammar.",
    },
    {
        id: "word-study",
        title: "Tap a word to look it up",
        body: "Tap a word in the King James and its Strong’s entry opens over the page. From there, find the other verses that use it, or open its full page in the Dictionary.",
        image: wordStudy,
        alt: "The Strong’s entry for the Greek word agapao, open over John 3:16.",
        keep: "bottom",
    },
    {
        id: "commentary",
        title: "Read with Matthew Henry",
        body: "Switch from the Bible to his Concise Commentary for notes on the passage, then switch back.",
        image: commentary,
        alt: "Matthew Henry’s Concise Commentary open at Genesis 1.",
    },
    {
        id: "search",
        title: "Find the verse you half remember",
        body: "Search for a word or an exact phrase in the whole Bible, one Testament or one book. Strong’s numbers work too.",
        image: search,
        alt: "Search results for the word light, starting at Genesis 1:3, with the word highlighted in each verse.",
    },
    {
        id: "library",
        title: "Keep your place",
        body: "Bookmark verses, sort them into folders with their own highlight colour, and go back to what you were reading.",
        image: library,
        alt: "Bookmarks in the Library: John 3:16, Romans 10:9, Psalms 23:1 and Genesis 1:1, then three folders in different colours.",
    },
];

const screens = [
    {
        id: "reading",
        image: reading,
        alt: "John 3 in the King James Version, with the words of Christ in red.",
    },
    ...features,
];

// The first two steps, the introduction and offline, both show the reading
// screen. After them each feature has a screen of its own.
const OFFLINE_STEP = 1;
// Everything after the features keeps the last one, so a jump straight to the
// end of the page doesn't leave the phone on an earlier step.
const LAST_STEP = OFFLINE_STEP + features.length;
const screenForStep = (step: number) => Math.max(0, step - OFFLINE_STEP);

function Phone({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.phone}>
            <div className={styles.phoneBody}>
                <div className={styles.phoneScreen}>{children}</div>
                <span className={styles.island} />
            </div>
        </div>
    );
}

function AppStoreBadge() {
    return (
        <a className={styles.badge} href={APP_STORE_URL}>
            <img
                src="/simplescripture/app-store-badge.svg"
                alt="Download on the App Store"
                width={168}
                height={56}
            />
        </a>
    );
}

export default function SimpleScripturePage() {
    const mainRef = React.useRef<HTMLElement>(null);
    const [step, setStep] = React.useState(0);
    const [sideBySide, setSideBySide] = React.useState(false);

    React.useEffect(() => {
        const query = window.matchMedia(SIDE_BY_SIDE);
        const update = () => setSideBySide(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    // The step crossing the middle of the window decides what the phone shows.
    React.useEffect(() => {
        if (!sideBySide) {
            setStep(0);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setStep(
                            Number((entry.target as HTMLElement).dataset.step)
                        );
                    }
                }
            },
            { rootMargin: "-50% 0px -50% 0px" }
        );
        mainRef.current
            ?.querySelectorAll("[data-step]")
            .forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [sideBySide]);

    const activeScreen = screenForStep(step);

    return (
        <>
            <Head>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <link rel="canonical" href={PAGE_URL} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={PAGE_URL} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta
                    property="og:image"
                    content={`${PAGE_URL}/og.png`}
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="apple-itunes-app" content="app-id=6830668465" />
                {/* "only" stops browsers darkening the page themselves, as
                    Safari's Adaptive Dark Mode does. */}
                <meta
                    name="color-scheme"
                    content={DARK_MODE ? "light dark" : "light only"}
                />
                {/* Next keeps only one tag per name unless each has a key. */}
                <meta
                    key="theme-light"
                    name="theme-color"
                    content="#ffffff"
                    media={
                        DARK_MODE ? "(prefers-color-scheme: light)" : undefined
                    }
                />
                {DARK_MODE && (
                    <meta
                        key="theme-dark"
                        name="theme-color"
                        content="#0e1613"
                        media="(prefers-color-scheme: dark)"
                    />
                )}
            </Head>
            <div
                className={`${styles.page} ${hanken.className}`}
                data-dark-mode={DARK_MODE || undefined}
            >
                <header className={styles.bar}>
                    <a className={styles.brand} href="#top">
                        <Image src={appIcon} alt="" width={36} height={36} />
                        SimpleScripture
                    </a>
                    <nav className={styles.nav} aria-label="Page">
                        <a href="#offline">Offline</a>
                        <a href="#interlinear">Features</a>
                        <a href="#open-source">Open source</a>
                    </nav>
                    <a className={styles.download} href={APP_STORE_URL}>
                        Download
                    </a>
                </header>

                <main id="top" ref={mainRef}>
                    <div className={styles.split}>
                        <section className={styles.hero} data-step={0}>
                            <h1>A simple Bible reader that works offline.</h1>
                            <p className={styles.lede}>
                                The King James Version, commentary, and Greek
                                and Hebrew study tools, all on your iPhone or
                                iPad.
                            </p>
                            <AppStoreBadge />
                            <p className={styles.small}>
                                Free. Needs iOS 27 or iPadOS 27.
                            </p>
                        </section>

                        <div
                            className={styles.stage}
                            data-offline={step === OFFLINE_STEP || undefined}
                        >
                            <Phone>
                                {screens.map((screen, index) =>
                                    index === 0 || sideBySide ? (
                                        <div
                                            key={screen.id}
                                            className={styles.screen}
                                            data-position={
                                                index < activeScreen
                                                    ? "before"
                                                    : index > activeScreen
                                                      ? "after"
                                                      : "current"
                                            }
                                            aria-hidden={index !== activeScreen}
                                        >
                                            <Image
                                                src={screen.image}
                                                alt={screen.alt}
                                                sizes={PHONE_SIZES}
                                                quality={90}
                                                loading="eager"
                                                fetchPriority={
                                                    index === 0 ? "high" : "low"
                                                }
                                                aria-hidden={
                                                    index === 0 &&
                                                    sideBySide &&
                                                    step >= OFFLINE_STEP
                                                }
                                            />
                                            {index === 0 && sideBySide && (
                                                <Image
                                                    className={
                                                        styles.noSignal
                                                    }
                                                    data-shown={
                                                        step >= OFFLINE_STEP ||
                                                        undefined
                                                    }
                                                    src={readingOffline}
                                                    alt="The same page of John 3 with no Wi-Fi and no mobile signal."
                                                    aria-hidden={
                                                        step < OFFLINE_STEP
                                                    }
                                                    sizes={PHONE_SIZES}
                                                    quality={90}
                                                    loading="eager"
                                                    fetchPriority="low"
                                                />
                                            )}
                                        </div>
                                    ) : null
                                )}
                            </Phone>
                        </div>

                        <div className={styles.steps}>
                            <section
                                id="offline"
                                className={styles.offline}
                                data-step={OFFLINE_STEP}
                            >
                                <h2>No signal? Keep reading.</h2>
                                <p>
                                    Everything comes with the app, so there is
                                    nothing more to download and no account to
                                    make. It works on a plane, out bush, or in
                                    the back pew.
                                </p>
                                <dl>
                                    {bundled.map(([name, detail]) => (
                                        <div key={name}>
                                            <dt>{name}</dt>
                                            <dd>{detail}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>

                            {features.map((feature, index) => (
                                <section
                                    key={feature.id}
                                    id={feature.id}
                                    className={styles.feature}
                                    data-step={OFFLINE_STEP + 1 + index}
                                >
                                    <h2>{feature.title}</h2>
                                    <p>{feature.body}</p>
                                    <div
                                        className={styles.inlineStage}
                                        data-keep={feature.keep}
                                    >
                                        <Phone>
                                            <Image
                                                src={feature.image}
                                                alt={feature.alt}
                                                sizes={PHONE_SIZES}
                                                quality={90}
                                            />
                                        </Phone>
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>

                    <section
                        className={styles.ipad}
                        id="ipad"
                        data-step={LAST_STEP}
                    >
                        <div className={styles.ipadText}>
                            <h2>More room on iPad</h2>
                            <p>
                                On the bigger screen, the Dictionary keeps its
                                list of words next to the entry you are reading.
                                Look up a Greek or Hebrew word, see what it
                                means, and see how the King James translates it.
                            </p>
                        </div>
                        <div className={styles.tablet}>
                            <div className={styles.tabletBody}>
                                <Image
                                    src={ipadDictionary}
                                    alt="The Dictionary on iPad. A list of Greek words on the left, and the entry for agape, love, on the right."
                                    sizes="(min-width: 900px) 600px, 92vw"
                                    quality={90}
                                />
                            </div>
                        </div>
                    </section>

                    <section
                        className={styles.close}
                        id="open-source"
                        data-step={LAST_STEP}
                    >
                        <div>
                            <Image src={appIcon} alt="" width={96} height={96} />
                            <h2>Free, with nothing to buy inside.</h2>
                            <AppStoreBadge />
                        </div>
                        <div className={styles.story}>
                            <p>
                                PocketSword was one of my favourite Bible apps
                                growing up. It stopped getting updates and
                                slowly disappeared off my devices. It was open
                                source, so I forked it and rewrote it for newer
                                iPhones. SimpleScripture is the result.
                            </p>
                            <p>
                                The original was made by Nic Carter and the
                                CrossWire Bible Society. SimpleScripture is open
                                source too.
                            </p>
                            <a href={GITHUB_URL}>See the code on GitHub</a>
                        </div>
                    </section>
                </main>

                <footer className={styles.footer}>
                    <Link href="/">Made by Tim</Link>
                    <a href={`${GITHUB_URL}/blob/main/docs/user-guide.md`}>
                        User guide
                    </a>
                    <a href={`${GITHUB_URL}/issues`}>Report a problem</a>
                </footer>
            </div>
            <noscript>
                <style>{`.${styles.inlineStage}{display:block !important}`}</style>
            </noscript>
        </>
    );
}
