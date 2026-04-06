const saveLevelExpData = (level, experience) => {
    localStorage.setItem('level', level.toString());
    localStorage.setItem('experience', experience.toString());
};

const getLevelExpData = () => {
    const level = localStorage.getItem('level');
    const experience = localStorage.getItem('experience');
    return {
        level: level ? parseInt(level) : 1,
        experience: experience ? parseInt(experience) : 0
    };
};

export { saveLevelExpData, getLevelExpData };
