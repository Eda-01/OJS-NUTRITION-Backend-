import { CreateAddressDto } from './dto/create-address.dto';
export declare class AddressesService {
    private addresses;
    findAll(): any[];
    create(dto: CreateAddressDto): {
        createdAt: Date;
        title: string;
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        district: string;
        phone?: string;
        id: string;
    };
}
