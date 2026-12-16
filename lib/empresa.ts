// ============================================================
// IDENTIFICAÇÃO DO FORNECEDOR (Decreto 7.962/2013, art. 2º, e LGPD, art. 9º)
// Preencha com os dados REAIS da empresa. Enquanto um campo estiver vazio,
// ele simplesmente não aparece no site (rodapé, Política e Termos).
//   nomeEmpresarial: razão social (ou nome completo, se não tiver CNPJ)
//   documento:       "CNPJ 00.000.000/0000-00" (ou "CPF ..." se não tiver CNPJ)
//   endereco:        endereço físico completo (rua, número, bairro, cidade/UF, CEP)
// ============================================================
export const EMPRESA = {
  nomeFantasia: "Cartões Rio Claro - Representação Gráfica",
  nomeEmpresarial: "SARA BIOTTO SIMOES (MEI)",
  documento: "CNPJ 20.289.605/0001-51",
  endereco: "",
  email: "cartoesrioclaro@gmail.com",
  whatsappExibicao: "(19) 99612-4615",
}

/** Linha de identificação legal (nome empresarial · documento · endereço), só com o que estiver preenchido. */
export function identificacaoLegal(): string {
  return [EMPRESA.nomeEmpresarial, EMPRESA.documento, EMPRESA.endereco].filter((s) => s.trim()).join(" · ")
}
