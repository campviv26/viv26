import React from 'react'

export function formatPhone(value) {
    value = value.replace(/\D/g, "")

    if (value.length > 11) value = value.slice(0, 11)
    
    if (value.length > 6) {
        return value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    }

    if (value.length > 2) {
        return value.replace(/(\d{2})(\d{0,5})/, "($1) $2")
      }

     return value.replace(/(\d{0,2})/, "($1")
}

export function formatRg(value) {
  value = value.replace(/\D/g, ""); // remove tudo que não é número

  if (value.length > 9) value = value.slice(0, 10);

  if (value.length > 7) {
    return value.replace(/(\d{2})(\d{3})(\d{3})(\d{1})/, "$1.$2.$3-$4");
  }

  if (value.length > 5) {
    return value.replace(/(\d{2})(\d{3})(\d{0,3})/, "$1.$2.$3");
  }

  if (value.length > 2) {
    return value.replace(/(\d{2})(\d{0,3})/, "$1.$2");
  }

  return value;
}

export function formatCpf(value) {
  value = value.replace(/\D/g, "");

  if (value.length > 11) value = value.slice(0, 11);

  if (value.length > 9) {
    return value.replace(
      /(\d{3})(\d{3})(\d{3})(\d{2})/,
      "$1.$2.$3-$4"
    );
  }

  if (value.length > 6) {
    return value.replace(
      /(\d{3})(\d{3})(\d{0,3})/,
      "$1.$2.$3"
    );
  }

  if (value.length > 3) {
    return value.replace(
      /(\d{3})(\d{0,3})/,
      "$1.$2"
    );
  }

  return value;
}

export function formatCep(value) {
  value = value.replace(/\D/g, "");

  if (value.length > 8) value = value.slice(0, 8);

  if (value.length > 5) {
    return value.replace(/(\d{5})(\d{0,3})/, "$1-$2");
  }

  return value;
}

export function formatCard(value) {
  // remove tudo que não for número
  value = value.replace(/\D/g, "");

  // limita a 16 dígitos
  value = value.slice(0, 16);

  // agrupa em blocos de 4
  return value
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();
}

export function formatValidade(value) {
  value = value.replace(/\D/g, ""); // remove não números

  if (value.length > 4) {
    value = value.slice(0, 4); // máximo 4 dígitos (MMYY)
  }

  // quando tiver 3+ dígitos, vira MM/YY
  if (value.length >= 3) {
    value = value.replace(/(\d{2})(\d{1,2})/, "$1/$2");
  }

  return value;
}

export function formatCvv(value) {
  value = value.replace(/\D/g, ""); // só número
  return value.slice(0, 3);         // máximo 3 dígitos
}
