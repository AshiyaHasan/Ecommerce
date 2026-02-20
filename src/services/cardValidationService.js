const cardValidationService = {
  validate(card) {
    if (!card || !card.cardNumber) return false;
    const cleaned = String(card.cardNumber).replace(/\D/g, '');
    return cleaned.length >= 13 && cleaned.length <= 19;
  }
};

export default cardValidationService;
