const NAVBAR_OFFSET = 75;

const scrollToSection = (sectionId, offset = NAVBAR_OFFSET) => {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const top =
    element.getBoundingClientRect().top + window.scrollY - Math.max(offset, 0);

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: "smooth",
  });
};

export default scrollToSection;
