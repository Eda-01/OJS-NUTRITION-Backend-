import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type ProductPhotoModel = runtime.Types.Result.DefaultSelection<Prisma.$ProductPhotoPayload>;
export type AggregateProductPhoto = {
    _count: ProductPhotoCountAggregateOutputType | null;
    _avg: ProductPhotoAvgAggregateOutputType | null;
    _sum: ProductPhotoSumAggregateOutputType | null;
    _min: ProductPhotoMinAggregateOutputType | null;
    _max: ProductPhotoMaxAggregateOutputType | null;
};
export type ProductPhotoAvgAggregateOutputType = {
    id: number | null;
    productId: number | null;
    size: number | null;
    order: number | null;
};
export type ProductPhotoSumAggregateOutputType = {
    id: number | null;
    productId: number | null;
    size: number | null;
    order: number | null;
};
export type ProductPhotoMinAggregateOutputType = {
    id: number | null;
    productId: number | null;
    isPrimary: boolean | null;
    url: string | null;
    size: number | null;
    order: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProductPhotoMaxAggregateOutputType = {
    id: number | null;
    productId: number | null;
    isPrimary: boolean | null;
    url: string | null;
    size: number | null;
    order: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProductPhotoCountAggregateOutputType = {
    id: number;
    productId: number;
    isPrimary: number;
    url: number;
    size: number;
    order: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ProductPhotoAvgAggregateInputType = {
    id?: true;
    productId?: true;
    size?: true;
    order?: true;
};
export type ProductPhotoSumAggregateInputType = {
    id?: true;
    productId?: true;
    size?: true;
    order?: true;
};
export type ProductPhotoMinAggregateInputType = {
    id?: true;
    productId?: true;
    isPrimary?: true;
    url?: true;
    size?: true;
    order?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProductPhotoMaxAggregateInputType = {
    id?: true;
    productId?: true;
    isPrimary?: true;
    url?: true;
    size?: true;
    order?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProductPhotoCountAggregateInputType = {
    id?: true;
    productId?: true;
    isPrimary?: true;
    url?: true;
    size?: true;
    order?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProductPhotoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductPhotoWhereInput;
    orderBy?: Prisma.ProductPhotoOrderByWithRelationInput | Prisma.ProductPhotoOrderByWithRelationInput[];
    cursor?: Prisma.ProductPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProductPhotoCountAggregateInputType;
    _avg?: ProductPhotoAvgAggregateInputType;
    _sum?: ProductPhotoSumAggregateInputType;
    _min?: ProductPhotoMinAggregateInputType;
    _max?: ProductPhotoMaxAggregateInputType;
};
export type GetProductPhotoAggregateType<T extends ProductPhotoAggregateArgs> = {
    [P in keyof T & keyof AggregateProductPhoto]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProductPhoto[P]> : Prisma.GetScalarType<T[P], AggregateProductPhoto[P]>;
};
export type ProductPhotoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductPhotoWhereInput;
    orderBy?: Prisma.ProductPhotoOrderByWithAggregationInput | Prisma.ProductPhotoOrderByWithAggregationInput[];
    by: Prisma.ProductPhotoScalarFieldEnum[] | Prisma.ProductPhotoScalarFieldEnum;
    having?: Prisma.ProductPhotoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProductPhotoCountAggregateInputType | true;
    _avg?: ProductPhotoAvgAggregateInputType;
    _sum?: ProductPhotoSumAggregateInputType;
    _min?: ProductPhotoMinAggregateInputType;
    _max?: ProductPhotoMaxAggregateInputType;
};
export type ProductPhotoGroupByOutputType = {
    id: number;
    productId: number;
    isPrimary: boolean;
    url: string;
    size: number;
    order: number;
    createdAt: Date;
    updatedAt: Date;
    _count: ProductPhotoCountAggregateOutputType | null;
    _avg: ProductPhotoAvgAggregateOutputType | null;
    _sum: ProductPhotoSumAggregateOutputType | null;
    _min: ProductPhotoMinAggregateOutputType | null;
    _max: ProductPhotoMaxAggregateOutputType | null;
};
type GetProductPhotoGroupByPayload<T extends ProductPhotoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProductPhotoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProductPhotoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProductPhotoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProductPhotoGroupByOutputType[P]>;
}>>;
export type ProductPhotoWhereInput = {
    AND?: Prisma.ProductPhotoWhereInput | Prisma.ProductPhotoWhereInput[];
    OR?: Prisma.ProductPhotoWhereInput[];
    NOT?: Prisma.ProductPhotoWhereInput | Prisma.ProductPhotoWhereInput[];
    id?: Prisma.IntFilter<"ProductPhoto"> | number;
    productId?: Prisma.IntFilter<"ProductPhoto"> | number;
    isPrimary?: Prisma.BoolFilter<"ProductPhoto"> | boolean;
    url?: Prisma.StringFilter<"ProductPhoto"> | string;
    size?: Prisma.IntFilter<"ProductPhoto"> | number;
    order?: Prisma.IntFilter<"ProductPhoto"> | number;
    createdAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
};
export type ProductPhotoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    product?: Prisma.ProductOrderByWithRelationInput;
};
export type ProductPhotoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.ProductPhotoWhereInput | Prisma.ProductPhotoWhereInput[];
    OR?: Prisma.ProductPhotoWhereInput[];
    NOT?: Prisma.ProductPhotoWhereInput | Prisma.ProductPhotoWhereInput[];
    productId?: Prisma.IntFilter<"ProductPhoto"> | number;
    isPrimary?: Prisma.BoolFilter<"ProductPhoto"> | boolean;
    url?: Prisma.StringFilter<"ProductPhoto"> | string;
    size?: Prisma.IntFilter<"ProductPhoto"> | number;
    order?: Prisma.IntFilter<"ProductPhoto"> | number;
    createdAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
}, "id">;
export type ProductPhotoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ProductPhotoCountOrderByAggregateInput;
    _avg?: Prisma.ProductPhotoAvgOrderByAggregateInput;
    _max?: Prisma.ProductPhotoMaxOrderByAggregateInput;
    _min?: Prisma.ProductPhotoMinOrderByAggregateInput;
    _sum?: Prisma.ProductPhotoSumOrderByAggregateInput;
};
export type ProductPhotoScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProductPhotoScalarWhereWithAggregatesInput | Prisma.ProductPhotoScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProductPhotoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProductPhotoScalarWhereWithAggregatesInput | Prisma.ProductPhotoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"ProductPhoto"> | number;
    productId?: Prisma.IntWithAggregatesFilter<"ProductPhoto"> | number;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"ProductPhoto"> | boolean;
    url?: Prisma.StringWithAggregatesFilter<"ProductPhoto"> | string;
    size?: Prisma.IntWithAggregatesFilter<"ProductPhoto"> | number;
    order?: Prisma.IntWithAggregatesFilter<"ProductPhoto"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ProductPhoto"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ProductPhoto"> | Date | string;
};
export type ProductPhotoCreateInput = {
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    product: Prisma.ProductCreateNestedOneWithoutPhotosInput;
};
export type ProductPhotoUncheckedCreateInput = {
    id?: number;
    productId: number;
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProductPhotoUpdateInput = {
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    product?: Prisma.ProductUpdateOneRequiredWithoutPhotosNestedInput;
};
export type ProductPhotoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    productId?: Prisma.IntFieldUpdateOperationsInput | number;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoCreateManyInput = {
    id?: number;
    productId: number;
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProductPhotoUpdateManyMutationInput = {
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    productId?: Prisma.IntFieldUpdateOperationsInput | number;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoListRelationFilter = {
    every?: Prisma.ProductPhotoWhereInput;
    some?: Prisma.ProductPhotoWhereInput;
    none?: Prisma.ProductPhotoWhereInput;
};
export type ProductPhotoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProductPhotoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProductPhotoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
};
export type ProductPhotoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProductPhotoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProductPhotoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
};
export type ProductPhotoCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput> | Prisma.ProductPhotoCreateWithoutProductInput[] | Prisma.ProductPhotoUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.ProductPhotoCreateOrConnectWithoutProductInput | Prisma.ProductPhotoCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.ProductPhotoCreateManyProductInputEnvelope;
    connect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
};
export type ProductPhotoUncheckedCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput> | Prisma.ProductPhotoCreateWithoutProductInput[] | Prisma.ProductPhotoUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.ProductPhotoCreateOrConnectWithoutProductInput | Prisma.ProductPhotoCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.ProductPhotoCreateManyProductInputEnvelope;
    connect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
};
export type ProductPhotoUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput> | Prisma.ProductPhotoCreateWithoutProductInput[] | Prisma.ProductPhotoUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.ProductPhotoCreateOrConnectWithoutProductInput | Prisma.ProductPhotoCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.ProductPhotoUpsertWithWhereUniqueWithoutProductInput | Prisma.ProductPhotoUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.ProductPhotoCreateManyProductInputEnvelope;
    set?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    disconnect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    delete?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    connect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    update?: Prisma.ProductPhotoUpdateWithWhereUniqueWithoutProductInput | Prisma.ProductPhotoUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.ProductPhotoUpdateManyWithWhereWithoutProductInput | Prisma.ProductPhotoUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.ProductPhotoScalarWhereInput | Prisma.ProductPhotoScalarWhereInput[];
};
export type ProductPhotoUncheckedUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput> | Prisma.ProductPhotoCreateWithoutProductInput[] | Prisma.ProductPhotoUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.ProductPhotoCreateOrConnectWithoutProductInput | Prisma.ProductPhotoCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.ProductPhotoUpsertWithWhereUniqueWithoutProductInput | Prisma.ProductPhotoUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.ProductPhotoCreateManyProductInputEnvelope;
    set?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    disconnect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    delete?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    connect?: Prisma.ProductPhotoWhereUniqueInput | Prisma.ProductPhotoWhereUniqueInput[];
    update?: Prisma.ProductPhotoUpdateWithWhereUniqueWithoutProductInput | Prisma.ProductPhotoUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.ProductPhotoUpdateManyWithWhereWithoutProductInput | Prisma.ProductPhotoUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.ProductPhotoScalarWhereInput | Prisma.ProductPhotoScalarWhereInput[];
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type ProductPhotoCreateWithoutProductInput = {
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProductPhotoUncheckedCreateWithoutProductInput = {
    id?: number;
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProductPhotoCreateOrConnectWithoutProductInput = {
    where: Prisma.ProductPhotoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput>;
};
export type ProductPhotoCreateManyProductInputEnvelope = {
    data: Prisma.ProductPhotoCreateManyProductInput | Prisma.ProductPhotoCreateManyProductInput[];
    skipDuplicates?: boolean;
};
export type ProductPhotoUpsertWithWhereUniqueWithoutProductInput = {
    where: Prisma.ProductPhotoWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProductPhotoUpdateWithoutProductInput, Prisma.ProductPhotoUncheckedUpdateWithoutProductInput>;
    create: Prisma.XOR<Prisma.ProductPhotoCreateWithoutProductInput, Prisma.ProductPhotoUncheckedCreateWithoutProductInput>;
};
export type ProductPhotoUpdateWithWhereUniqueWithoutProductInput = {
    where: Prisma.ProductPhotoWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProductPhotoUpdateWithoutProductInput, Prisma.ProductPhotoUncheckedUpdateWithoutProductInput>;
};
export type ProductPhotoUpdateManyWithWhereWithoutProductInput = {
    where: Prisma.ProductPhotoScalarWhereInput;
    data: Prisma.XOR<Prisma.ProductPhotoUpdateManyMutationInput, Prisma.ProductPhotoUncheckedUpdateManyWithoutProductInput>;
};
export type ProductPhotoScalarWhereInput = {
    AND?: Prisma.ProductPhotoScalarWhereInput | Prisma.ProductPhotoScalarWhereInput[];
    OR?: Prisma.ProductPhotoScalarWhereInput[];
    NOT?: Prisma.ProductPhotoScalarWhereInput | Prisma.ProductPhotoScalarWhereInput[];
    id?: Prisma.IntFilter<"ProductPhoto"> | number;
    productId?: Prisma.IntFilter<"ProductPhoto"> | number;
    isPrimary?: Prisma.BoolFilter<"ProductPhoto"> | boolean;
    url?: Prisma.StringFilter<"ProductPhoto"> | string;
    size?: Prisma.IntFilter<"ProductPhoto"> | number;
    order?: Prisma.IntFilter<"ProductPhoto"> | number;
    createdAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProductPhoto"> | Date | string;
};
export type ProductPhotoCreateManyProductInput = {
    id?: number;
    isPrimary?: boolean;
    url: string;
    size: number;
    order: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProductPhotoUpdateWithoutProductInput = {
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoUncheckedUpdateWithoutProductInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoUncheckedUpdateManyWithoutProductInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProductPhotoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    isPrimary?: boolean;
    url?: boolean;
    size?: boolean;
    order?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["productPhoto"]>;
export type ProductPhotoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    isPrimary?: boolean;
    url?: boolean;
    size?: boolean;
    order?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["productPhoto"]>;
export type ProductPhotoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    isPrimary?: boolean;
    url?: boolean;
    size?: boolean;
    order?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["productPhoto"]>;
export type ProductPhotoSelectScalar = {
    id?: boolean;
    productId?: boolean;
    isPrimary?: boolean;
    url?: boolean;
    size?: boolean;
    order?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ProductPhotoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "productId" | "isPrimary" | "url" | "size" | "order" | "createdAt" | "updatedAt", ExtArgs["result"]["productPhoto"]>;
export type ProductPhotoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type ProductPhotoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type ProductPhotoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type $ProductPhotoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ProductPhoto";
    objects: {
        product: Prisma.$ProductPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
        order: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["productPhoto"]>;
    composites: {};
};
export type ProductPhotoGetPayload<S extends boolean | null | undefined | ProductPhotoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload, S>;
export type ProductPhotoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProductPhotoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProductPhotoCountAggregateInputType | true;
};
export interface ProductPhotoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ProductPhoto'];
        meta: {
            name: 'ProductPhoto';
        };
    };
    findUnique<T extends ProductPhotoFindUniqueArgs>(args: Prisma.SelectSubset<T, ProductPhotoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProductPhotoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProductPhotoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProductPhotoFindFirstArgs>(args?: Prisma.SelectSubset<T, ProductPhotoFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProductPhotoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProductPhotoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProductPhotoFindManyArgs>(args?: Prisma.SelectSubset<T, ProductPhotoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProductPhotoCreateArgs>(args: Prisma.SelectSubset<T, ProductPhotoCreateArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProductPhotoCreateManyArgs>(args?: Prisma.SelectSubset<T, ProductPhotoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProductPhotoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProductPhotoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProductPhotoDeleteArgs>(args: Prisma.SelectSubset<T, ProductPhotoDeleteArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProductPhotoUpdateArgs>(args: Prisma.SelectSubset<T, ProductPhotoUpdateArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProductPhotoDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProductPhotoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProductPhotoUpdateManyArgs>(args: Prisma.SelectSubset<T, ProductPhotoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProductPhotoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProductPhotoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProductPhotoUpsertArgs>(args: Prisma.SelectSubset<T, ProductPhotoUpsertArgs<ExtArgs>>): Prisma.Prisma__ProductPhotoClient<runtime.Types.Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProductPhotoCountArgs>(args?: Prisma.Subset<T, ProductPhotoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProductPhotoCountAggregateOutputType> : number>;
    aggregate<T extends ProductPhotoAggregateArgs>(args: Prisma.Subset<T, ProductPhotoAggregateArgs>): Prisma.PrismaPromise<GetProductPhotoAggregateType<T>>;
    groupBy<T extends ProductPhotoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProductPhotoGroupByArgs['orderBy'];
    } : {
        orderBy?: ProductPhotoGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProductPhotoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductPhotoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProductPhotoFieldRefs;
}
export interface Prisma__ProductPhotoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    product<T extends Prisma.ProductDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProductDefaultArgs<ExtArgs>>): Prisma.Prisma__ProductClient<runtime.Types.Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProductPhotoFieldRefs {
    readonly id: Prisma.FieldRef<"ProductPhoto", 'Int'>;
    readonly productId: Prisma.FieldRef<"ProductPhoto", 'Int'>;
    readonly isPrimary: Prisma.FieldRef<"ProductPhoto", 'Boolean'>;
    readonly url: Prisma.FieldRef<"ProductPhoto", 'String'>;
    readonly size: Prisma.FieldRef<"ProductPhoto", 'Int'>;
    readonly order: Prisma.FieldRef<"ProductPhoto", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"ProductPhoto", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ProductPhoto", 'DateTime'>;
}
export type ProductPhotoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where: Prisma.ProductPhotoWhereUniqueInput;
};
export type ProductPhotoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where: Prisma.ProductPhotoWhereUniqueInput;
};
export type ProductPhotoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where?: Prisma.ProductPhotoWhereInput;
    orderBy?: Prisma.ProductPhotoOrderByWithRelationInput | Prisma.ProductPhotoOrderByWithRelationInput[];
    cursor?: Prisma.ProductPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductPhotoScalarFieldEnum | Prisma.ProductPhotoScalarFieldEnum[];
};
export type ProductPhotoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where?: Prisma.ProductPhotoWhereInput;
    orderBy?: Prisma.ProductPhotoOrderByWithRelationInput | Prisma.ProductPhotoOrderByWithRelationInput[];
    cursor?: Prisma.ProductPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductPhotoScalarFieldEnum | Prisma.ProductPhotoScalarFieldEnum[];
};
export type ProductPhotoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where?: Prisma.ProductPhotoWhereInput;
    orderBy?: Prisma.ProductPhotoOrderByWithRelationInput | Prisma.ProductPhotoOrderByWithRelationInput[];
    cursor?: Prisma.ProductPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductPhotoScalarFieldEnum | Prisma.ProductPhotoScalarFieldEnum[];
};
export type ProductPhotoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductPhotoCreateInput, Prisma.ProductPhotoUncheckedCreateInput>;
};
export type ProductPhotoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProductPhotoCreateManyInput | Prisma.ProductPhotoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProductPhotoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    data: Prisma.ProductPhotoCreateManyInput | Prisma.ProductPhotoCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProductPhotoIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProductPhotoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductPhotoUpdateInput, Prisma.ProductPhotoUncheckedUpdateInput>;
    where: Prisma.ProductPhotoWhereUniqueInput;
};
export type ProductPhotoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProductPhotoUpdateManyMutationInput, Prisma.ProductPhotoUncheckedUpdateManyInput>;
    where?: Prisma.ProductPhotoWhereInput;
    limit?: number;
};
export type ProductPhotoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductPhotoUpdateManyMutationInput, Prisma.ProductPhotoUncheckedUpdateManyInput>;
    where?: Prisma.ProductPhotoWhereInput;
    limit?: number;
    include?: Prisma.ProductPhotoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProductPhotoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where: Prisma.ProductPhotoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProductPhotoCreateInput, Prisma.ProductPhotoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProductPhotoUpdateInput, Prisma.ProductPhotoUncheckedUpdateInput>;
};
export type ProductPhotoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
    where: Prisma.ProductPhotoWhereUniqueInput;
};
export type ProductPhotoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductPhotoWhereInput;
    limit?: number;
};
export type ProductPhotoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductPhotoSelect<ExtArgs> | null;
    omit?: Prisma.ProductPhotoOmit<ExtArgs> | null;
    include?: Prisma.ProductPhotoInclude<ExtArgs> | null;
};
export {};
