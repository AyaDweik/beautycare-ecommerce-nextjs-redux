export default function InstagramOne({ singleRow }) {
  return (
    <div className="instagram-one">
      <div className="instagram-one__background">
        {Array.from(Array(singleRow ? 7 : 14), (e, i) => (
          <a
            href="https://www.instagram.com/vivmana/"
            className="instagram-one__background__item"
            key={i}
          >
            <img
              src={
                process.env.PUBLIC_URL +
                `/assets/images/instagram/InstagramOne/${i + 1}.png`
              }
              alt="Instagram image"
            />
          </a>
        ))}
      </div>
      <a target = '_blank' href="https://www.instagram.com/vivmana/" className="instagram-one__content">
        <i className="fab fa-instagram"></i>
        <h5>  تابعينا على الانستغرام  </h5>
        <p>@vivmana</p>
      </a>
    </div>
  );
}
