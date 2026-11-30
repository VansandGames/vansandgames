(() => {
    const browserLanguages = navigator.languages?.length
        ? navigator.languages
        : [navigator.language || "en"];

    const isRussian = browserLanguages.some(language =>
        language.toLowerCase().startsWith("ru")
    );

    const destination = isRussian ? "./ru/" : "./en/";

    window.location.replace(destination);
})();
