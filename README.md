page accueilpage connexion 


entrepot dashboard
livraison en cours avec en chargement, depart arrivé
commande récurentes


magasin dashboard 
commandes automatisé
création nouvelles commande automatisé
livraison en cours avec en chargement, depart arrivé


// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?
// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init

generator client {
    provider = "prisma-client-js"
}

datasource db {
    provider = "postgresql"
    url      = env("DATABASE_URL")
}

// ─── Enums ────────────────────────────────────────────────────────────────────

enum UserRole {
    ADMIN
    WAREHOUSE_MANAGER
    COURIER
    CLIENT
}

/// Store zone type — drives eligible truck sizes and accessibility rules
enum ZoneType {
    RURAL      // large trucks
    INDUSTRIAL // medium or large trucks
    URBAN      // small trucks only
}

enum TruckSize {
    SMALL
    MEDIUM
    LARGE
}

enum TruckStatus {
    AVAILABLE
    IN_USE
    MAINTENANCE
}

/// Client-chosen optimisation goal for an order
enum OrderPriority {
    BEST_PRICE
    BEST_DELAY
}

enum OrderStatus {
    CREATED
    ASSIGNED
    OUT_FOR_DELIVERY
    DELIVERED
    VALIDATED
    FAILED
    CANCELED
}

enum DeliveryStatus {
    PLANNED
    IN_PROGRESS
    COMPLETED
    CANCELED
}

// ─── Core models ──────────────────────────────────────────────────────────────

model User {
    id               String   @id @default(cuid())
    email            String   @unique
    name             String?
    passwordHash     String
    refreshTokenHash String?
    role             UserRole

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt

    /// One-to-one: a WAREHOUSE_MANAGER is linked to exactly one warehouse
    managedWarehouse Warehouse?
    /// Deliveries driven by this courier
    deliveries       Delivery[]
}

/// One region = one warehouse; stores belong to a region
model Region {
    id   String @id @default(cuid())
    name String @unique

    warehouse Warehouse?
    stores    Store[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// Reused from original schema — now covers warehouse and store addresses
model Address {
    id         String   @id @default(cuid())
    street     String
    city       String
    postalCode String
    country    String
    lat        Decimal?
    lng        Decimal?

    warehouse Warehouse?
    stores    Store[]
}

/// One warehouse per region; owns trucks and dispatches deliveries
model Warehouse {
    id   String @id @default(cuid())
    name String

    regionId String @unique
    region   Region @relation(fields: [regionId], references: [id])

    addressId String  @unique
    address   Address @relation(fields: [addressId], references: [id])

    managerId String? @unique
    manager   User?   @relation(fields: [managerId], references: [id])

    /// Base truck quota included in the contract
    maxTrucks      Int
    /// Extra cost (€) charged per additional truck beyond maxTrucks
    extraTruckCost Decimal?

    trucks     Truck[]
    deliveries Delivery[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// Physical truck assigned to a warehouse
model Truck {
    id          String      @id @default(cuid())
    plateNumber String      @unique
    size        TruckSize
    status      TruckStatus @default(AVAILABLE)

    maxWeightKg  Decimal // maximum load in kg
    maxVolumeCbm Decimal // maximum load in m³

    /// Zone types this truck is allowed to enter (accessibility constraint)
    allowedZones ZoneType[]

    warehouseId String
    warehouse   Warehouse @relation(fields: [warehouseId], references: [id])

    deliveries Delivery[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// A physical store that receives deliveries
model Store {
    id   String   @id @default(cuid())
    name String
    zone ZoneType // determines eligible truck sizes

    regionId String
    region   Region @relation(fields: [regionId], references: [id])

    addressId String
    address   Address @relation(fields: [addressId], references: [id])

    timeSlots StoreTimeSlot[]
    orders    Order[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// Recurring delivery time windows accepted by a store
model StoreTimeSlot {
    id      String @id @default(cuid())
    storeId String
    store   Store  @relation(fields: [storeId], references: [id])

    dayOfWeek Int    // 0 = Monday … 6 = Sunday
    startTime String // "HH:MM" 24-h
    endTime   String // "HH:MM" 24-h

    @@unique([storeId, dayOfWeek, startTime])
}

/// A catalogue item sold by the palette
model Article {
    id          String  @id @default(cuid())
    name        String
    description String?

    weightKgPerPallet  Decimal // kg per palette unit
    volumeCbmPerPallet Decimal // m³ per palette unit

    orderItems OrderItem[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// An order placed by a store (replaces Package)
model Order {
    id         String        @id @default(cuid())
    trackingId String        @unique @default(cuid())
    status     OrderStatus   @default(CREATED)
    priority   OrderPriority @default(BEST_PRICE)
    /// Whether this order may share a truck with others placed on different dates
    stackable  Boolean       @default(true)

    storeId String
    store   Store  @relation(fields: [storeId], references: [id])

    /// Preferred delivery date requested by the store
    requestedDate          DateTime?
    /// Preferred time window (must fall within a StoreTimeSlot)
    requestedSlotStartTime String?   // "HH:MM"
    requestedSlotEndTime   String?   // "HH:MM"

    items        OrderItem[]
    deliveryStop DeliveryStop?

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// Line items within an order (N palettes of a given article)
model OrderItem {
    id        String  @id @default(cuid())
    orderId   String
    order     Order   @relation(fields: [orderId], references: [id])
    articleId String
    article   Article @relation(fields: [articleId], references: [id])

    quantity Int // number of palettes

    /// Weight/volume snapshots captured at order creation to freeze catalogue values
    snapshotWeightKg  Decimal
    snapshotVolumeCbm Decimal

    @@unique([orderId, articleId])
}

// ─── Delivery models ──────────────────────────────────────────────────────────

/// A single truck run from a warehouse (replaces Tour)
model Delivery {
    id     String         @id @default(cuid())
    status DeliveryStatus @default(PLANNED)
    date   DateTime

    warehouseId String
    warehouse   Warehouse @relation(fields: [warehouseId], references: [id])

    courierId String?
    courier   User?   @relation(fields: [courierId], references: [id])

    truckId String?
    truck   Truck?  @relation(fields: [truckId], references: [id])

    /// Optional grouping when multiple deliveries are batched together
    groupedDeliveryId String?
    groupedDelivery   GroupedDelivery? @relation(fields: [groupedDeliveryId], references: [id])

    scheduledDeparture DateTime?
    estimatedArrival   DateTime?
    /// Peak-hour surcharge applied to this delivery (€)
    additionalCost     Decimal?

    stops DeliveryStop[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// Groups multiple deliveries that share a zone or zone type (replaces no prior model)
model GroupedDelivery {
    id       String    @id @default(cuid())
    /// Zone type shared by grouped deliveries (null = mixed)
    zoneType ZoneType?
    notes    String?

    deliveries Delivery[]

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

/// One stop per order within a delivery (replaces TourStop)
model DeliveryStop {
    id         String   @id @default(cuid())
    deliveryId String
    delivery   Delivery @relation(fields: [deliveryId], references: [id])

    orderId String  @unique
    order   Order   @relation(fields: [orderId], references: [id])

    sequence    Int
    plannedEta  DateTime?
    completedAt DateTime?

    proof ProofOfDelivery?
}

/// Photo + GPS evidence recorded at the point of delivery
model ProofOfDelivery {
    id             String       @id @default(cuid())
    deliveryStopId String       @unique
    deliveryStop   DeliveryStop @relation(fields: [deliveryStopId], references: [id])

    photoUrl String
    takenAt  DateTime @default(now())
    gpsLat   Decimal?
    gpsLng   Decimal?
    notes    String?
}

dans un futur proche je vais avoir une api complete avec ce schéma prisma, fait moi une maquette en html css js tailwind ionicon pour montrer un visuel de comment ça va être et a quoi ça va ressembler et base toi sur la charte graphique de https://www.infflux.com le style doit correspondre a la charte graphique de infflux