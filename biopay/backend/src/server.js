const { app, bootstrap } = require('./app');

const PORT = process.env.PORT || 4000;

bootstrap()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`BioPay API listening on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to bootstrap app', error);
    process.exit(1);
  });
