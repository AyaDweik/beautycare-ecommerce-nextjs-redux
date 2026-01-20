import classNames from "classnames";

export default function SocialIcons({ className, colored }) {
  return (
    <ul className={`${classNames(className)} social-icons`}>
      {/* <li>
        <a
          style={{ color: colored && "#2463ac" }}
          href="https://www.facebook.com/"
        >
          <i className="fab fa-facebook-f" />
        </a>
      </li> */}
      {/* <li>
        <a style={{ color: colored && "#00c4fc" }} href="https://twitter.com">
          <i className="fab fa-twitter" />
        </a>
      </li> */}
      <li>
        <a target='_blank'
          style={{ color: colored && "#dd34c1" }}
          href="https://www.instagram.com/vivmana/"
        >
          <i className="fab fa-instagram" />
        </a>
      </li>
      <li>
        <a target='_blank'
          style={{ color: colored && "#ff081c" }}
          href="https://www.youtube.com/channel/UCs9bTA3Awahg4zoXKQJADwA"
        >
          <i className="fab fa-youtube" />
        </a>
      </li>
    </ul>
  );
}
