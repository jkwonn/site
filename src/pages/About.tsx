import PreviewLink from "../components/PreviewLink";

export default function About() {
  return (
    <article className="about-content">
      <p>
        Justin Kwon is an engineer interested in building software that lives in
        the real world. He is currently working on faster plastics manufacturing
        factories as a co-founder at{" "}
        <PreviewLink
          href="https://sinter.systems"
          image="/previews/sinter.jpg"
          label="sinter.systems"
        >
          Sinter
        </PreviewLink>
        .
      </p>
      <p>
        Outside of work, he enjoys reading, taking care of his fish, and making
        videos under the alias{" "}
        <PreviewLink
          href="https://www.youtube.com/@jkwonnn"
          image="/previews/jkwon-youtube.jpg"
          label="youtube.com/@jkwonnn"
        >
          jkwon
        </PreviewLink>
        .
      </p>
      <p>
        Contact him at{" "}
        <a className="email-link" href="mailto:justin@sinter.systems">
          justin@sinter.systems
        </a>
        .
      </p>
    </article>
  );
}
