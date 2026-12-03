import styles from "./media.module.css";

const imageExtensions = ["png", "jpg", "jpeg", "svg"];
const videoExtensions = ["mp4"];

const getFileExtension = (src) => {
  if (typeof src !== "string") {
    return "";
  }

  const cleanSource = src.split("?")[0].split("#")[0].toLowerCase();

  return cleanSource.split(".").pop();
};

const Media = ({
  src,
  type = "auto",

  alt = "",
  ariaLabel,

  width = "100%",
  height = "auto",
  fit = "cover",

  controls = true,
  autoPlay = false,
  muted = false,
  loop = false,

  href,
  target = "_self",
  linkLabel,

  caption,
  className = "",
}) => {
  const extension = getFileExtension(src);

  let selectedType = type;

  if (type === "auto") {
    if (videoExtensions.includes(extension)) {
      selectedType = "video";
    } else {
      selectedType = "image";
    }
  }

  const wrapperClasses = [styles.wrapper, className].filter(Boolean).join(" ");

  const mediaStyle = {
    width,
    height,
    objectFit: fit,
  };

  const mediaElement =
    selectedType === "video" ? (
      <video
        src={src}
        controls={controls}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        aria-label={ariaLabel}
        className={styles.media}
        style={mediaStyle}
      >
        Your browser does not support video playback.
      </video>
    ) : (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={styles.media}
        style={mediaStyle}
      />
    );

  const mediaContent = href ? (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      aria-label={linkLabel}
      className={styles.link}
    >
      {mediaElement}
    </a>
  ) : (
    mediaElement
  );

  return (
    <figure className={wrapperClasses}>
      {mediaContent}

      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
};

export default Media;
