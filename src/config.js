// Set the VITE_*_URL variables at build time to point somewhere else
export default {
  zacatzontli: import.meta.env.VITE_ZACATZONTLI_URL || 'https://zacatzontli.herokuapp.com',
  tepoztecatl: import.meta.env.VITE_TEPOZTECATL_URL || 'https://tepoztecatl.herokuapp.com',
  yacatecuhtli: import.meta.env.VITE_YACATECUHTLI_URL || 'https://yacatecuhtli.herokuapp.com',
  huitzilopochtli: import.meta.env.VITE_HUITZILOPOCHTLI_URL || 'https://huitzilopochtli.herokuapp.com',
};
