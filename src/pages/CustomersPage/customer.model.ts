interface Customer {
  name: string;
  email: string;
  phone: string;
  inn: number | null;
  ogrn: number | null;
  passport_series: number | null;
  passport_number: number | null;
  issued: string;
  issued_date: string;
  division_number: number | null;
  correspondent_account: number | null;
  payment_account: number | null;
  bank_name: string;
  bic: number | null;
  registration_address: string;
  legal_address: string;
  contract_number: number | null;
  contract_date: string;
}

enum ClientFieldLabel {
  id = "ID",
  name = "ФИО",
  email = "Email",
  phone = "Телефон",
  inn = "ИНН",
  ogrn = "ОГРН",
  passport_series = "Серия паспорта",
  passport_number = "Номер паспорта",
  issued = "Кем выдан",
  issued_date = "Дата выдачи",
  division_number = "Код подразделения",
  correspondent_account = "Корреспондентский счёт",
  payment_account = "Расчётный счёт",
  bank_name = "Наименование банка",
  bic = "БИК",
  registration_address = "Адрес регистрации",
  legal_address = "Юридический адрес",
  contract_number = "Номер договора",
  contract_date = "Дата договора",
}

export type { Customer };
export { ClientFieldLabel };
