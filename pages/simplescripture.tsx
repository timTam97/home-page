import React from "react";
import Head from "next/head";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";

import appIcon from "../public/simplescripture/app-icon.png";
import dictionary from "../public/simplescripture/iphone-dictionary.png";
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
const APP_STORE_URL = "https://apps.apple.com/app/simplescripture/id6830668465";
const GITHUB_URL = "https://github.com/timTam97/simplescripture";

const TITLE = "SimpleScripture: A simple and elegant iOS-native Bible app";
const DESCRIPTION =
    "KJV, commentary, Greek and Hebrew study tools – all on your iPhone or iPad.";

// Light only for now. Set this to true and the page follows the visitor's
// system setting, using the dark styles in SimpleScripture.module.css.
const DARK_MODE: boolean = false;

// The pinned phone only exists beside the text from this size up. The height
// keeps large iPhones in landscape on the stacked layout, where a phone that
// fits whole would be too small to read.
// Keep in step with the media queries in SimpleScripture.module.css.
const SIDE_BY_SIDE = "(min-width: 900px) and (min-height: 500px)";
const PHONE_SIZES = `${SIDE_BY_SIDE} 372px, 300px`;

const bundled = [
    ["King James Version", "The whole Bible with the words of Christ in red."],
    [
        "Matthew Henry’s Concise Commentary",
        "A condensed commentary on almost every verse in the Bible.",
    ],
    ["Strong’s dictionaries", "What the Greek and Hebrew words mean."],
    ["Robinson’s morphology", "Greek grammar in plain English."],
    [
        "Hebrew, Aramaic and Greek interlinear text",
        "The original words from STEPBible’s data.",
    ],
];

// How a screen takes over from the one before it. The first three follow one
// verse down to one word, so each starts from something already on the screen.
//   verse: the verse lifts to the top and its Greek opens underneath.
//   sheet: the tapped word flashes and its entry rises over the page.
//   grow:  the entry grows from that sheet to a full page.
//   push:  a different place in the app, so it slides in as iOS does.
type Enter = "verse" | "sheet" | "grow" | "push";

type Screen = {
    id: string;
    image: StaticImageData;
    alt: string;
    enter?: Enter;
};

type Feature = Screen & {
    title: string;
    body: string;
    enter: Enter;
    // Which end of the screen to keep when a small display crops the phone.
    keep?: "bottom";
};

const features: Feature[] = [
    {
        id: "interlinear",
        enter: "verse",
        title: "See the words behind each verse",
        body: "Interlinear mode\u00a0– view the original Hebrew and Greek alongside the English KJV.",
        image: interlinear,
        alt: "John 3:16 in the app, with each Greek word underneath, how it is said, its meaning and its grammar.",
    },
    {
        id: "word-study",
        enter: "sheet",
        title: "Tap a word to look it up",
        body: "Tap any word in the Bible and its Strong’s entry opens over the page. Find the other verses that use it or explore further in the Dictionary.",
        image: wordStudy,
        alt: "The Strong’s entry for the Greek word agapao, open over John 3:16.",
        keep: "bottom",
    },
    {
        id: "dictionary",
        enter: "grow",
        title: "Browse the Dictionary",
        body: "View a Dictionary of all Greek and Hebrew words. See what each one means, how it’s translated, and any related words.",
        image: dictionary,
        alt: "The Dictionary page for the Greek word agapao, G25: its definition, a count of each way the KJV translates it, and related words.",
    },
    {
        id: "search",
        enter: "push",
        title: "Find the verse you half remember",
        body: "Search for a word or an exact phrase across Scripture. Strong’s numbers work too!",
        image: search,
        alt: "Search results for the word light, starting at Genesis 1:3, with the word highlighted in each verse.",
    },
    {
        id: "library",
        enter: "push",
        title: "Keep your place",
        body: "Bookmark verses, sort them into folders with their own highlight colour, and go back to what you were reading.",
        image: library,
        alt: "Bookmarks in the Library: John 3:16, Romans 10:9, Psalms 23:1 and Genesis 1:1, then three folders in different colours.",
    },
];

const screens: Screen[] = [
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

type Position = "before" | "current" | "after";

// One screen in a phone. Some take over in pieces, and each piece is a real
// capture cropped to one part, so a finished screen is always the whole capture.
function PhoneScreen({
    index,
    position,
    decorative = false,
    pinned = false,
    offline,
}: {
    index: number;
    position: Position;
    decorative?: boolean;
    pinned?: boolean;
    // For the reading screen where it can lose its signal: whether it has.
    offline?: boolean;
}) {
    const { image, alt, enter } = screens[index];
    const capture = {
        sizes: PHONE_SIZES,
        quality: 90,
        // Otherwise a piece can be blank for a frame as it starts to move.
        decoding: "sync" as const,
        loading: pinned ? ("eager" as const) : undefined,
        fetchPriority: pinned
            ? index === 0
                ? ("high" as const)
                : ("low" as const)
            : undefined,
    };
    const main = { ...capture, src: image, alt: decorative ? "" : alt };
    const piece = { ...capture, alt: "", "aria-hidden": true };

    return (
        <div
            className={styles.screen}
            data-enter={enter}
            data-leave={screens[index + 1]?.enter}
            data-position={position}
            aria-hidden={decorative || position !== "current"}
        >
            {enter === "verse" ? (
                <>
                    <span className={styles.gap} />
                    <Image {...main} className={styles.chrome} />
                    <div className={styles.rows}>
                        <Image {...piece} src={image} />
                    </div>
                    <Image {...piece} className={styles.verse} src={reading} />
                </>
            ) : enter === "sheet" ? (
                <>
                    <div className={styles.behind}>
                        <Image {...main} />
                    </div>
                    <span className={styles.tapped} />
                    <Image {...piece} className={styles.sheet} src={image} />
                </>
            ) : enter === "grow" ? (
                <>
                    <Image {...main} className={styles.entry} />
                    <Image {...piece} className={styles.status} src={image} />
                </>
            ) : (
                <Image {...main} aria-hidden={offline} />
            )}
            {offline !== undefined && (
                <Image
                    {...capture}
                    className={styles.noSignal}
                    data-shown={offline || undefined}
                    src={readingOffline}
                    alt="The same page of John 3 with no Wi-Fi and no mobile signal."
                    aria-hidden={!offline}
                    fetchPriority="low"
                />
            )}
        </div>
    );
}

// How much of a feature's phone must show before it moves on.
const IN_VIEW = 0.9;

// The phone inside a feature on the stacked layout. It waits on the screen
// before its own, then moves on once, when nearly all of it is in view. It
// renders already moved on, so it is right without scripts too.
function FeaturePhone({ feature }: { feature: Feature }) {
    const ref = React.useRef<HTMLDivElement>(null);
    const [arrived, setArrived] = React.useState(true);
    const index = screens.indexOf(feature);
    const moves = feature.enter !== "push";

    React.useEffect(() => {
        const stage = ref.current;
        if (!moves || !stage) return;
        // A link straight to this feature. The browser may not have scrolled
        // here yet, so the check below could miss that it is being seen.
        if (window.location.hash === `#${feature.id}`) return;
        let first = true;
        let stopped = false;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (first) {
                    first = false;
                    // Already seen, or scrolled past: leave it as it is.
                    if (
                        entry.isIntersecting ||
                        entry.boundingClientRect.top < 0
                    ) {
                        observer.disconnect();
                    } else {
                        setArrived(false);
                    }
                    return;
                }
                // A phone held sideways is shorter than the stage, so there
                // it only has to fill the window.
                const room = Math.min(
                    entry.boundingClientRect.height,
                    entry.rootBounds?.height ?? window.innerHeight,
                );
                if (
                    entry.isIntersecting &&
                    entry.intersectionRect.height >= room * IN_VIEW
                ) {
                    observer.disconnect();
                    const images = [...stage.querySelectorAll("img")];
                    Promise.allSettled(
                        images.map((image) => {
                            // Lazy images that are cropped out never load.
                            image.loading = "eager";
                            return image.decode();
                        }),
                    ).then(() => {
                        if (!stopped) setArrived(true);
                    });
                }
            },
            { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
        );
        observer.observe(stage);
        return () => {
            stopped = true;
            observer.disconnect();
        };
    }, [moves, feature.id]);

    return (
        <div ref={ref} className={styles.inlineStage} data-keep={feature.keep}>
            <Phone>
                {moves && (
                    <PhoneScreen
                        index={index - 1}
                        position={arrived ? "before" : "current"}
                        decorative
                    />
                )}
                <PhoneScreen
                    index={index}
                    position={arrived ? "current" : "after"}
                />
            </Phone>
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

    // A step keeps the phone until it has left the middle fifth of the window.
    // By then the next step's text is in view, whichever way you scroll.
    React.useEffect(() => {
        if (!sideBySide) {
            setStep(0);
            return;
        }
        const inMiddle = new Set<Element>();
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) inMiddle.add(entry.target);
                    else inMiddle.delete(entry.target);
                }
                const steps = [...inMiddle].map((element) =>
                    Number((element as HTMLElement).dataset.step),
                );
                setStep((step) =>
                    steps.length === 0 || steps.includes(step)
                        ? step
                        : Math.max(...steps),
                );
            },
            { rootMargin: "-40% 0px -40% 0px" },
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
                <meta property="og:image" content={`${PAGE_URL}/og.png`} />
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
                id="top"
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

                <main ref={mainRef}>
                    <div className={styles.split}>
                        <section className={styles.hero} data-step={0}>
                            <h1>
                                A simple and elegant{" "}
                                <span className={styles.nowrap}>
                                    iOS-native
                                </span>{" "}
                                Bible app.
                            </h1>
                            <p className={styles.lede}>
                                The KJV, commentary, Greek and Hebrew study
                                tools&nbsp;– all on your iPhone or iPad.
                            </p>
                            <AppStoreBadge />
                            <p className={styles.small}>
                                Free and Open Source. iOS 27+.
                            </p>
                        </section>

                        <div
                            className={styles.stage}
                            data-offline={step === OFFLINE_STEP || undefined}
                        >
                            <Phone>
                                {screens.map((screen, index) =>
                                    index === 0 || sideBySide ? (
                                        <PhoneScreen
                                            key={screen.id}
                                            index={index}
                                            position={
                                                index < activeScreen
                                                    ? "before"
                                                    : index > activeScreen
                                                      ? "after"
                                                      : "current"
                                            }
                                            pinned
                                            offline={
                                                index === 0 && sideBySide
                                                    ? step >= OFFLINE_STEP
                                                    : undefined
                                            }
                                        />
                                    ) : null,
                                )}
                            </Phone>
                        </div>

                        <div className={styles.steps}>
                            <section
                                id="offline"
                                className={styles.offline}
                                data-step={OFFLINE_STEP}
                            >
                                <h2>A fully featured Scripture experience.</h2>
                                <p>
                                    Everything comes with the app and works
                                    offline&nbsp;– nothing to download and no
                                    account to create.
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
                                    <FeaturePhone feature={feature} />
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
                                SimpleScripture is optimised for the iPad’s
                                bigger screen. It’s a great companion for your
                                study of God’s Word.
                            </p>
                        </div>
                        <div className={styles.tablet}>
                            <div className={styles.tabletBody}>
                                <Image
                                    src={ipadDictionary}
                                    alt="The Dictionary on iPad. A list of Greek words on the left, and the entry for agape, love, on the right."
                                    sizes={`${SIDE_BY_SIDE} 600px, 92vw`}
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
                            <Image
                                src={appIcon}
                                alt=""
                                width={96}
                                height={96}
                            />
                            <h2>Free and Open Source.</h2>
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
                <style>{`.${styles.inlineStage}{display:flex !important}`}</style>
            </noscript>
        </>
    );
}
