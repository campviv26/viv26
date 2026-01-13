export async function getCepData(cep) {
  try {
    const cleanCep = cep.replace(/\D/g, "");

    const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);

    const data = await res.json();

    if (data.erro) return null;

    return data;
  } catch (e) {
    return null;
  }
}
