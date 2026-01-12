export async function getInfoData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/infos`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",

        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getSlidesData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/slides`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",

        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getBrandsData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/brands`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getCategoriesData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/categories`,
    {
      cache: "no-store",
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getProductsByTypeData(type, locale) {
  // const queryParams = new URLSearchParams(params).toString();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/products/criteria/${type}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
      // body: params,
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getAboutData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/about`,
    {
      method: "GET",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getContactData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/contact`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

export async function getProductDetailData(id, locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/products/${id}`,
    {
      method: "GET",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

//
export async function getOrderData(uuid, locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/order/${uuid}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",

        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

//
export async function getPaymentAccountsData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/payment_accounts`,
    {
      method: "GET",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}

//
export async function getProductsData(locale) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API_KEY}/products`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
        Accept: "application/json",

        Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const result = await response.json();
  return result;
}
