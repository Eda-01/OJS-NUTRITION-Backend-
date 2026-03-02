import { AddressesService } from './addresses.service';
import { CreateAddressDto } from './dto/create-address.dto';
export declare class AddressesController {
    private readonly addressesService;
    constructor(addressesService: AddressesService);
    findAll(): any[];
    create(createAddressDto: CreateAddressDto): {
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
