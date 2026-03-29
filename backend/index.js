const PORT = process.env.PORT || 8000;

import app from './app.js';

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});