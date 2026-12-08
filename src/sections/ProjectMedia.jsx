import { Shot } from '../ui/Shot.jsx'

// One preview per project, framed the way the screenshot was taken:
// a browser window, a browser with a phone beside it, a row of phones, or a
// typographic cover when there is no screenshot at all (mbOSok runs in QEMU).
export function ProjectMedia({ project }) {
  const { media } = project
  if (media.type === 'cover') {
    return (
      <div className="pm pm--cover" aria-hidden="true">
        <span className="pm-cover__name">{project.name}</span>
        <span className="pm-cover__lines">
          {media.lines.map(line => (
            <span key={line}>{line}</span>
          ))}
        </span>
      </div>
    )
  }

  if (media.type === 'phones') {
    return (
      <div className="pm pm--phones">
        {media.shots.map((shot, i) => (
          <span className={`pm-phone pm-phone--${i}`} key={shot.src}>
            <Shot {...shot} />
          </span>
        ))}
      </div>
    )
  }

  const [desktop, mobile] = media.shots
  return (
    <div className={`pm pm--${media.type}`}>
      <span className="pm-browser">
        <span className="pm-browser__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span className="pm-browser__url">{media.url}</span>
        </span>
        <Shot {...desktop} className="pm-browser__shot" />
      </span>
      {mobile ? (
        <span className="pm-phone pm-phone--side">
          <Shot {...mobile} />
        </span>
      ) : null}
    </div>
  )
}
