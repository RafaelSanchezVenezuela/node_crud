const productService = require('../../../services/product.service');

const productRepository = require('../../../repositories/product.repository');

jest.mock('../../../repositories/product.repository');

describe('Product Service', () => {

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('should create product successfully', async () => {

        const mockProduct = {
            id: 1,
            name: 'Laptop',
            price: 1000
        };

        productRepository.create.mockResolvedValue(mockProduct);

        const result = await productService.createProduct(mockProduct);

        expect(result).toEqual(mockProduct);

        expect(productRepository.create).toHaveBeenCalledTimes(1);
    });
});

/*describe('Product Service', () => {

    test('should sum correctly', () => {

        expect(2 + 2).toBe(4);

    });
});*/