export const locale = {
  en: {
    404: "Page not found",
    401: "Invalid credentials",
    403: "You don't have permission to access this resource",
    400: "Bad request, please check your request body",
    500: "Something went wrong on our side, please try again later",
    422: "There was a problem with the data you sent, please try again",
    200: "Success",
  },
  id: {
    404: "Halaman tidak ditemukan",
    401: "Kredensial tidak valid",
    403: "Kamu tidak memiliki izin akses",
    400: "Kamu mengirimkan data yang tidak valid",
    500: "Kami mengalami kendala memproses perintahmu. Silahkan coba lagi",
    422: "Ada kesalahan pada data yang kamu kirimkan",
    200: "Berhasil",
  },
};

export const actions = {
  validation: {
    minLength: (min: number, field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} must be at least ${min} characters long`;
      }
      return `${field} harus memiliki panjang minimal ${min} karakter`;
    },
    length: (length: number, field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} must be ${length} characters long`;
      }
      return `${field} harus memiliki panjang ${length} karakter`;
    },
    maxLength: (max: number, field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} must be at most ${max} characters long`;
      }
      return `${field} harus memiliki panjang maksimal ${max} karakter`;
    },
    maxLengthArray: (max: number, field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} must be at most ${max} items long`;
      }
      return `${field} maksimal memiliki panjang ${max} item`;
    },
    regex: (field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} has invalid format`;
      }
      return `${field} memiliki format yang salah`;
    },
    required: (field: string, lang: "en" | "id") => {
      if (lang === "en") {
        return `${field} cannot be empty`;
      }
      return `${field} tidak boleh kosong`;
    },
  },
};
