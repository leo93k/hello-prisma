import { prisma } from "../lib/prisma.js";
import * as PrismaModule from "../generated/prisma/client.js";
const Prisma = PrismaModule.Prisma;

async function main() {
    console.log("🌱 Seeding database...");

    // Prisma Client 연결 확인
    await prisma.$connect();
    console.log("✅ Connected to database");

    // 기존 데이터 삭제 (순서 중요: 외래키 관계 고려)
    await prisma.favorite.deleteMany();
    await prisma.carAsset.deleteMany();
    await prisma.realEstateAsset.deleteMany();
    await prisma.asset.deleteMany();
    await prisma.agent.deleteMany();
    await prisma.user.deleteMany();

    console.log("✅ Cleared existing data");

    // 1. 유저 생성
    const normalUser1 = await prisma.user.create({
        data: {
            email: "user1@example.com",
            name: "홍길동",
            phone: "010-1234-5678",
            profileImage: "https://example.com/profile1.jpg",
            provider: "GOOGLE",
            role: "NORMAL",
        },
    });

    const normalUser2 = await prisma.user.create({
        data: {
            email: "user2@example.com",
            name: "김철수",
            phone: "010-2345-6789",
            provider: "APPLE",
            role: "NORMAL",
        },
    });

    const ownerUser = await prisma.user.create({
        data: {
            email: "owner@example.com",
            name: "집주인",
            phone: "010-3456-7890",
            passwordHash: "hashed_password_123",
            provider: "LOCAL",
            role: "OWNER",
        },
    });

    const agentUser = await prisma.user.create({
        data: {
            email: "agent@example.com",
            name: "공인중개사",
            phone: "010-4567-8901",
            passwordHash: "hashed_password_456",
            provider: "LOCAL",
            role: "AGENT",
        },
    });

    const adminUser = await prisma.user.create({
        data: {
            email: "admin@example.com",
            name: "관리자",
            phone: "010-5678-9012",
            passwordHash: "hashed_password_789",
            provider: "LOCAL",
            role: "ADMIN",
        },
    });

    console.log("✅ Created users");

    // 2. 중개사 정보 생성
    const agent = await prisma.agent.create({
        data: {
            userId: agentUser.id,
            officeName: "강남 부동산 중개사무소",
            licenseNumber: "12345-67890",
            officePhone: "02-1234-5678",
            officeAddress: "서울시 강남구 역삼동 123-45",
            verified: true,
        },
    });

    console.log("✅ Created agent");

    // 3. 부동산 Asset 생성
    const realEstateAsset1 = await prisma.asset.create({
        data: {
            title: "강남구 역삼동 원룸 전세",
            description:
                "강남역 도보 5분, 깨끗한 원룸입니다. 역세권이라 교통이 편리해요!",
            category: "REAL_ESTATE",
            userId: ownerUser.id,
            agentId: agent.id,
            realEstateAsset: {
                create: {
                    deposit: new Prisma.Decimal(500000000), // 5억
                    rent: null,
                    maintenanceFee: new Prisma.Decimal(50000), // 5만원
                    address: "서울시 강남구 역삼동 123-45",
                    lat: 37.5,
                    lng: 127.0364,
                    buildingType: "원룸",
                    yearBuilt: 2020,
                    totalFloors: 5,
                    floor: 3,
                    roomType: "원룸",
                    supplyArea: 28.5,
                    exclusiveArea: 19.2,
                    parking: "불가",
                    pet: false,
                    elevator: true,
                    shortTerm: false,
                },
            },
        },
    });

    const realEstateAsset2 = await prisma.asset.create({
        data: {
            title: "서초구 반포동 아파트 월세",
            description: "반포한강공원 인근 고급 아파트, 투룸 월세입니다.",
            category: "REAL_ESTATE",
            userId: ownerUser.id,
            agentId: agent.id,
            realEstateAsset: {
                create: {
                    deposit: new Prisma.Decimal(100000000), // 1억
                    rent: new Prisma.Decimal(1500000), // 150만원
                    maintenanceFee: new Prisma.Decimal(200000), // 20만원
                    address: "서울시 서초구 반포동 456-78",
                    lat: 37.508,
                    lng: 126.995,
                    buildingType: "아파트",
                    yearBuilt: 2015,
                    totalFloors: 20,
                    floor: 10,
                    roomType: "투룸",
                    supplyArea: 84.5,
                    exclusiveArea: 59.2,
                    parking: "2대 가능",
                    pet: true,
                    elevator: true,
                    shortTerm: false,
                },
            },
        },
    });

    const realEstateAsset3 = await prisma.asset.create({
        data: {
            title: "마포구 홍대입구 오피스텔 전세",
            description:
                "홍대입구역 도보 3분, 젊은 층이 선호하는 오피스텔입니다.",
            category: "REAL_ESTATE",
            userId: normalUser1.id,
            realEstateAsset: {
                create: {
                    deposit: new Prisma.Decimal(300000000), // 3억
                    rent: null,
                    maintenanceFee: new Prisma.Decimal(80000), // 8만원
                    address: "서울시 마포구 홍익동 789-12",
                    lat: 37.5563,
                    lng: 126.9236,
                    buildingType: "오피스텔",
                    yearBuilt: 2018,
                    totalFloors: 10,
                    floor: 5,
                    roomType: "원룸",
                    supplyArea: 35.2,
                    exclusiveArea: 24.8,
                    parking: "1대 가능",
                    pet: false,
                    elevator: true,
                    shortTerm: true,
                },
            },
        },
    });

    console.log("✅ Created real estate assets");

    // 4. 자동차 Asset 생성
    const carAsset1 = await prisma.asset.create({
        data: {
            title: "2020년 현대 아반떼 판매",
            description:
                "주행거리 적고 깨끗한 중고차입니다. 사고 이력 없습니다.",
            category: "CAR",
            userId: normalUser1.id,
            carAsset: {
                create: {
                    brand: "현대",
                    model: "아반떼",
                    year: 2020,
                    mileage: 35000,
                    fuelType: "가솔린",
                    transmission: "자동",
                    color: "화이트",
                    price: new Prisma.Decimal(18000000), // 1800만원
                    condition: "중고",
                    accidentHistory: false,
                },
            },
        },
    });

    const carAsset2 = await prisma.asset.create({
        data: {
            title: "2022년 기아 K5 하이브리드",
            description: "최신형 K5 하이브리드, 연비 좋고 상태 최상입니다.",
            category: "CAR",
            userId: normalUser2.id,
            carAsset: {
                create: {
                    brand: "기아",
                    model: "K5",
                    year: 2022,
                    mileage: 15000,
                    fuelType: "하이브리드",
                    transmission: "자동",
                    color: "블랙",
                    price: new Prisma.Decimal(32000000), // 3200만원
                    condition: "중고",
                    accidentHistory: false,
                },
            },
        },
    });

    const carAsset3 = await prisma.asset.create({
        data: {
            title: "2019년 BMW 320d",
            description: "BMW 320d 디젤, 고급 세단입니다.",
            category: "CAR",
            userId: normalUser2.id,
            carAsset: {
                create: {
                    brand: "BMW",
                    model: "320d",
                    year: 2019,
                    mileage: 45000,
                    fuelType: "디젤",
                    transmission: "자동",
                    color: "실버",
                    price: new Prisma.Decimal(45000000), // 4500만원
                    condition: "중고",
                    accidentHistory: true,
                },
            },
        },
    });

    console.log("✅ Created car assets");

    // 5. 기타 Asset 생성
    const etcAsset1 = await prisma.asset.create({
        data: {
            title: "맥북 프로 16인치 판매",
            description: "2021년형 맥북 프로, 상태 양호합니다.",
            category: "ETC",
            userId: normalUser1.id,
        },
    });

    const etcAsset2 = await prisma.asset.create({
        data: {
            title: "아이폰 14 프로 맥스",
            description: "거의 새 제품 수준, 박스 포함입니다.",
            category: "ETC",
            userId: normalUser2.id,
        },
    });

    console.log("✅ Created etc assets");

    // 6. 찜하기 생성
    await prisma.favorite.create({
        data: {
            userId: normalUser1.id,
            assetId: realEstateAsset1.id,
        },
    });

    await prisma.favorite.create({
        data: {
            userId: normalUser1.id,
            assetId: carAsset1.id,
        },
    });

    await prisma.favorite.create({
        data: {
            userId: normalUser2.id,
            assetId: realEstateAsset2.id,
        },
    });

    await prisma.favorite.create({
        data: {
            userId: normalUser2.id,
            assetId: carAsset2.id,
        },
    });

    console.log("✅ Created favorites");

    console.log("🎉 Seeding completed!");
}

main()
    .catch((e) => {
        console.error("❌ Error seeding database:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
