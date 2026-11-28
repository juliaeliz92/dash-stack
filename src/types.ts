import type { ReactNode } from "react";
import type { orderStatusValues, orderTypeValues } from "./constants";

type labelColor = {
    value: string;
    borderColor: string;
    checkedBackgroundColor: string;
    checkedBorderColor: string;
    backgroundColor?: string;
    textColor?: string;
}

const labels = {
    primary: "Primary",
    social: "Social",
    work: "Work",
    friends: "Friends"
}

type inboxListItem = {
    id: number;
    senderName: string;
    senderEmail: string;
    emailSubject: string;
    lastModifiedDate: string;
    label?: typeof labels[keyof typeof labels];
    conversation: {
        name: string;
        content: string;
        timestamp: string;
    }[];
}

interface SalesInsight {
    title: string;
    value: string;
    changePercent: string;
    increase: boolean;
    time: string;
    icon: string;
}

const SaleInsightKey = {
    User: "users",
    Order: "orders",
    Sales: "sales",
    pending: "pending"
} as const

interface SalesInsightIcon {
    key: typeof SaleInsightKey[keyof typeof SaleInsightKey];
    icon: ReactNode;
    background: string;
}

const Months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
]

interface SalesChartDataProps {
    month: typeof Months[number],
    sales: { value: number, percentage: number}[]
}

const productDealStates = [
    "Delivered",
    "Pending",
    "Rejected"
]

interface ProductDealProps {
    productName: string;
    imageURL: string;
    location: string;
    dateTime: string;
    piece: number;
    amount: string;
    status: typeof productDealStates[number];
}

type OfferCarouselData = {
    dateRange: string;
    title: string;
    caption: string;
    buttonText: string;
    backgroundColor: string;
    buttonColor: string;
}

type ProductProps = {
    id: number;
    images: string[];
    title: string;
    price: number;
    cur: string;
    rating: number;
    reviews: number;
}

interface InboxConversation {
    name: string;
    content: string | File;
    contentType: "text" | "file" | "image";
    timestamp: string;
    thumbnail?: string;
    isDrafted?: boolean;
}

interface InboxTableColumn {
    id: number;
    senderName: string;
    senderEmail: string;
    emailSubject: string;
    lastModifiedDate: string;
    isStarred: boolean;
    label?: string;
    conversation: InboxConversation[];
    draft?: InboxConversation;
    isSpam?: boolean;
    isTrash?: boolean;
}

interface NavItem {
    name: string;
    link: string;
    page: ReactNode;
    children?: NavItem[];
}

interface NavigationRoutes {
    group: {
        header?: string;
        items: NavItem[];
    }
}

type ButtonGroupItem = {
    name: string;
    icon?: ReactNode;
    disabled?:boolean;
    onClick: () => void;
}

interface SpeechRecognitionEvent extends Event {
    resultIndex: number;
    results: SpeechRecognitionResultList;
}

interface CustomSpeechRecognition extends EventTarget {
    continuous: boolean;
    onresult: (event: Event) => void;
    start: () => void;
    stop: () => void;
}

interface OrderTypes {
    label: string;
    value: string;
}

interface SelectablePillsProps {
    options: string[];
    selectedOptions: string[];
    onChange: (selectedOptions: string[]) => void;
}

type OrderType = typeof orderTypeValues[number]["value"];
type OrderStatus = typeof orderStatusValues[number]["value"];

interface OrderListProps {
    id: number;
    customerName: string;
    customerAddress: string;
    date: string;
    orderType: OrderType;
    orderStatus: OrderStatus;
}

interface ProductStockProps {
    productId: number;
    productName: string;
    productImage: string;
    productCategory: OrderType;
    productPrice: number;
    productPieces: number;
    availableColors: string[];
}

export type {
    labelColor,
    inboxListItem,
    SalesInsight,
    SalesInsightIcon,
    SalesChartDataProps,
    ProductDealProps,
    OfferCarouselData,
    ProductProps,
    InboxTableColumn,
    NavigationRoutes,
    NavItem,
    ButtonGroupItem,
    SpeechRecognitionEvent,
    CustomSpeechRecognition,
    InboxConversation,
    OrderTypes,
    SelectablePillsProps,
    OrderListProps,
    OrderType,
    OrderStatus,
    ProductStockProps
};

export { SaleInsightKey, Months, productDealStates, labels };



