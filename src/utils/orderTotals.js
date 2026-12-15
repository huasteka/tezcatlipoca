// Takes out exactly this row: two rows may share the merchandise and the client or supplier
export function removeLine(rows, row) {
  return rows.filter((other) => other !== row);
}

// The discount can never be larger than the gross value
export function applyDiscount(form) {
  form.discount = Math.min(form.discount, form.gross_value);
  form.net_value = form.gross_value - form.discount;
}
