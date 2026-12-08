// Markup is kept single-column, semantic (h1/h2/h3/ul) and in reading order
// (title before date) so ATS parsers extract the PDF text correctly.

const createItem = ({ date, role, org, title, location, description, list }) => {
  const heading = role ?? title

  const subRow =
    org || (location && !role)
      ? /* html */ `
        <div class="item__row item__sub">
          <span class="item__org">${org ?? ''}</span>
          ${location ? /* html */ `<span class="item__location">${location}</span>` : ''}
        </div>
      `
      : ''

  const listEl = list
    ? /* html */ `<ul>${list.map((item) => /* html */ `<li>${item}</li>`).join('')}</ul>`
    : ''

  return /* html */ `
    <article class="item">
      <div class="item__row">
        <h3 class="item__title">${heading}</h3>
        <span class="item__date">${date}</span>
      </div>
      ${subRow}
      ${description ? /* html */ `<p class="item__text">${description}</p>` : ''}
      ${listEl}
    </article>
  `
}

const createSkills = (skills) => /* html */ `
  <ul class="skills">
    ${skills
      .map(
        ({ label, value }) =>
          /* html */ `<li><strong>${label}:</strong> ${value}</li>`,
      )
      .join('')}
  </ul>
`

const createHeader = () => /* html */ `
  <header class="top-block">
    <h1 class="top-block__name">Kongpon Charanwattanakit</h1>
    <p class="top-block__address">
      Bangkok, Thailand | <a href="tel:+66929959151">+66 92 995 9151</a> |
      <a href="mailto:jackykongpon@gmail.com">jackykongpon@gmail.com</a>
    </p>
    <p class="top-block__address">
      <a href="https://github.com/kykungz">github.com/kykungz</a> |
      <a href="https://linkedin.com/in/kykungz">linkedin.com/in/kykungz</a>
    </p>
  </header>
`

export const render = (data) => {
  document.querySelector('.header-data').innerHTML = createHeader()

  const fill = (id, html) => {
    const el = document.getElementById(id)
    if (el) el.innerHTML = html
  }

  fill('skills-data', createSkills(data.skills))
  fill('education-data', data.education.map(createItem).join(''))
  fill('experience-data', data.experience.map(createItem).join(''))
  fill('awards-data', data.awards.map(createItem).join(''))
  fill('speaker-data', data.speaker.map(createItem).join(''))
  fill('extra-data', data.extra.map(createItem).join(''))
}
