const choiceZones = document.querySelectorAll('.choice-zone');
    const selectAction = document.querySelector('.select-action');
    const resultView = document.querySelector('.result-view');
    const resultBack = document.querySelector('.result-view__back');
    const resultRetry = document.querySelector('.result-view__retry');
    const resultShare = document.querySelector('.result-view__share');
    const shareView = document.querySelector('.share-view');
    const shareClose = document.querySelector('.share-view__close');
    const reselectView = document.querySelector('.reselect-view');
    const reselectBack = document.querySelector('.reselect-view__back');
    const reselectAction = document.querySelector('.reselect-view__action');

    choiceZones.forEach((zone) => {
      const zoneChoices = zone.querySelectorAll('.choice-card');

      zoneChoices.forEach((choice) => {
        choice.addEventListener('click', () => {
          zoneChoices.forEach((item) => {
            const selected = item === choice;
            item.classList.toggle('is-selected', selected);
            item.setAttribute('aria-pressed', String(selected));
          });
        });
      });
    });

    selectAction.addEventListener('click', () => {
      resultView.classList.add('is-visible');
      resultView.setAttribute('aria-hidden', 'false');
      resultBack.focus();
    });

    resultBack.addEventListener('click', () => {
      resultView.classList.remove('is-visible');
      resultView.setAttribute('aria-hidden', 'true');
      selectAction.focus();
    });

    resultShare.addEventListener('click', () => {
      shareView.classList.add('is-visible');
      shareView.setAttribute('aria-hidden', 'false');
      shareClose.focus();
    });

    shareClose.addEventListener('click', () => {
      shareView.classList.remove('is-visible');
      shareView.setAttribute('aria-hidden', 'true');
      resultShare.focus();
    });

    resultRetry.addEventListener('click', () => {
      reselectView.classList.add('is-visible');
      reselectView.setAttribute('aria-hidden', 'false');
      reselectBack.focus();
    });

    reselectBack.addEventListener('click', () => {
      reselectView.classList.remove('is-visible');
      reselectView.setAttribute('aria-hidden', 'true');
      resultRetry.focus();
    });

    reselectAction.addEventListener('click', () => {
      reselectView.classList.remove('is-visible');
      reselectView.setAttribute('aria-hidden', 'true');
      resultView.classList.remove('is-visible');
      resultView.setAttribute('aria-hidden', 'true');
      selectAction.focus();
    });