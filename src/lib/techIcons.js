import {
    SiTypescript, SiRust, SiCloudflare, SiPython, SiFastapi, SiReact, SiPostgresql,
    SiPytorch, SiRubyonrails, SiApachekafka, SiRedis, SiDocker, SiOpenjdk, SiSpringboot,
    SiAmazonwebservices, SiGooglegemini, SiOpencv, SiTwilio, SiRailway, SiScikitlearn,
} from "react-icons/si";
import { Boxes, Workflow, Binary, Search, Eye, Network, BarChart3, Smartphone, Activity } from "lucide-react";

// Brand marks where one exists; a semantically-fitting lucide icon where it doesn't
// (e.g. no official mark for LangGraph, Protobuf, or a generic "REST API").
const ICON_MAP = {
    typescript: SiTypescript,
    rust: SiRust,
    cloudflareworkers: SiCloudflare,
    durableobjects: Boxes,
    realtimestreaming: Activity,
    python: SiPython,
    langgraph: Workflow,
    fastapi: SiFastapi,
    react: SiReact,
    reactnative: Smartphone,
    postgresql: SiPostgresql,
    postgresqlrls: SiPostgresql,
    postgres: SiPostgresql,
    pytorch: SiPytorch,
    rubyonrails: SiRubyonrails,
    kafka: SiApachekafka,
    redis: SiRedis,
    protobuf: Binary,
    docker: SiDocker,
    java: SiOpenjdk,
    springboot: SiSpringboot,
    aws: SiAmazonwebservices,
    rag: Search,
    geminiapi: SiGooglegemini,
    opencv: SiOpencv,
    yolov8: Eye,
    twilio: SiTwilio,
    railway: SiRailway,
    restapi: Network,
    lightgbm: BarChart3,
    scikitlearn: SiScikitlearn,
};

// "AWS (Lambda, DynamoDB)" -> "aws"; "PostgreSQL RLS" -> "postgresqlrls"
const normalize = (name) => name.replace(/\(.*?\)/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();

export function getTechIcon(name) {
    return ICON_MAP[normalize(name)] ?? Boxes;
}
