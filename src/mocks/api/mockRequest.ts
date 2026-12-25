interface MockRequestOptions {
  delay?: number;
}

export const mockRequest = async <T>(data: T, options: MockRequestOptions = {}): Promise<T> => {
  const { delay = 500 } = options;

  await new Promise((resolve) => setTimeout(resolve, delay));

  return data;
};
    