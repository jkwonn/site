import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getAllPosts } from "../lib/posts";
import { formatListDate } from "../lib/formatListDate";
import type { PostCategory } from "../lib/frontmatter";

export default function Thoughts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected: PostCategory =
    ["writing", "thoughts"].includes(searchParams.get("tab") ?? "") ? "writing" : "daily";
  const tabs: PostCategory[] = ["daily", "writing"];
  const tabRefs = useRef<
    Partial<Record<PostCategory, HTMLButtonElement | null>>
  >({});
  const posts = getAllPosts().filter(
    (post) => post.category === selected,
  );

  const selectTab = (category: PostCategory) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (category === "daily") next.delete("tab");
        else next.set("tab", category);
        return next;
      },
      { replace: true },
    );
  };

  return (
    <article className="about-content writing-content">
      <div
        className="writing-tabs"
        role="tablist"
        aria-label="Writing categories"
      >
        {tabs.map((category, index) => (
          <span key={category} role="presentation">
            {index > 0 && (
              <span className="writing-tab-divider" aria-hidden="true">
                {" "}
                /{" "}
              </span>
            )}
            <button
              ref={(element) => {
                tabRefs.current[category] = element;
              }}
              type="button"
              role="tab"
              id={`writing-tab-${category}`}
              aria-selected={selected === category}
              aria-controls="writing-panel"
              tabIndex={selected === category ? 0 : -1}
              onClick={() => selectTab(category)}
              onKeyDown={(event) => {
                let next: PostCategory;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight")
                  next = tabs[1 - index];
                else if (event.key === "Home") next = "daily";
                else if (event.key === "End") next = "writing";
                else return;
                event.preventDefault();
                selectTab(next);
                tabRefs.current[next]?.focus();
              }}
            >
              {category === 'daily' ? 'Daily' : 'Writing'}
            </button>
          </span>
        ))}
      </div>
      <div
        id="writing-panel"
        role="tabpanel"
        aria-labelledby={`writing-tab-${selected}`}
        tabIndex={0}
      >
        {posts.length > 0 ? (
          <table
            className="gear-table writing-table"
            aria-label={`${selected} writings`}
          >
            <colgroup>
              <col className="gear-date-column" />
              <col />
            </colgroup>
            <thead className="sr-only">
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Writing</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.slug}>
                  <td className="gear-row-date">
                    <time dateTime={post.date}>
                      {formatListDate(post.date)}
                    </time>
                  </td>
                  <td className="gear-row-name">
                    <Link to={`/thoughts/${post.slug}`}>{post.title}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </div>
    </article>
  );
}
