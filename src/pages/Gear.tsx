import { gearSections } from '../data/gear'
import { formatListDate, toISODate } from '../lib/formatListDate'

export default function Gear() {
  return (
    <article className="about-content gear-content">
      {gearSections.map((section, index) => {
        const tableId = `gear-section-${index}`
        const headingId = `${tableId}-heading`

        return (
          <section key={section.title}>
            <table className="gear-table" aria-labelledby={headingId}>
              <colgroup>
                <col className="gear-date-column" />
                <col />
                <col className="gear-use-column" />
              </colgroup>
              <thead className="sr-only">
                <tr><th scope="col">Updated</th><th scope="col">Item</th><th scope="col">Use case</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <h2 id={headingId} className="gear-section-heading">
                      {section.title}
                    </h2>
                  </td>
                  <td />
                  <td />
                </tr>
              </tbody>
              <tbody id={tableId}>
                {section.items.map((item) => {
                  const date = item.date
                  return (
                    <tr key={item.name}>
                      <td className="gear-row-date"><time dateTime={toISODate(date)}>{formatListDate(date)}</time></td>
                      <td className="gear-row-name" title={item.note}>{item.name}</td>
                      <td className="gear-row-use">{item.use}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </section>
        )
      })}
    </article>
  )
}
