"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Upload, Mic, Link as LinkIcon, FileAudio, FileVideo, FileImage, VideoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function TranscribePage() {
  const t = useTranslations("transcribe");
  const [activeTab, setActiveTab] = useState<"upload" | "record" | "link">("upload");

  const features = [
    { icon: FileImage, key: "image" },
    { icon: FileAudio, key: "audio" },
    { icon: FileVideo, key: "video" },
    { icon: VideoIcon, key: "videoLink" },
    { icon: Mic, key: "meeting" },
  ];

  const tools = [
    { key: "pdfConvert", icon: "📄" },
    { key: "pdfEdit", icon: "✏️" },
    { key: "aiRewrite", icon: "🤖" },
    { key: "textToVoice", icon: "🔊" },
    { key: "notepad", icon: "📝" },
    { key: "diagrams", icon: "📊" },
    { key: "aiDetect", icon: "🔍" },
    { key: "wordCount", icon: "🔢" },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Feature Icons */}
          <div className="flex justify-center gap-4 flex-wrap">
            {features.map((feature) => (
              <div
                key={feature.key}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <feature.icon className="w-8 h-8 text-blue-600" />
                <span className="text-xs text-gray-600">{t(`features.${feature.key}`)}</span>
              </div>
            ))}
          </div>

          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
              {t("title")}
            </h1>
            <p className="text-xl text-gray-600">
              {t("subtitle")}
            </p>
          </div>

          {/* Upload Tabs */}
          <div className="flex justify-center gap-4">
            <Button
              variant={activeTab === "upload" ? "default" : "outline"}
              onClick={() => setActiveTab("upload")}
              className="gap-2"
            >
              <Upload className="w-4 h-4" />
              {t("tabs.upload")}
            </Button>
            <Button
              variant={activeTab === "record" ? "default" : "outline"}
              onClick={() => setActiveTab("record")}
              className="gap-2"
            >
              <Mic className="w-4 h-4" />
              {t("tabs.record")}
            </Button>
            <Button
              variant={activeTab === "link" ? "default" : "outline"}
              onClick={() => setActiveTab("link")}
              className="gap-2"
            >
              <LinkIcon className="w-4 h-4" />
              {t("tabs.fromLink")}
            </Button>
          </div>

          {/* Upload Area */}
          <Card className="p-12 border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <Upload className="w-10 h-10 text-blue-600" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-900">
                  {t("upload.title")}
                </p>
                <p className="text-sm text-gray-500">
                  {t("upload.hint")}
                </p>
                <p className="text-xs text-gray-400">
                  {t("upload.limits")}
                </p>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                {t("upload.button")}
              </Button>
            </div>
          </Card>

          {/* AI Powered Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✨</span>
            </div>
            <span>{t("aiPowered")}</span>
          </div>

          {/* Terms */}
          <p className="text-xs text-gray-500">
            {t("terms")}
          </p>
        </div>
      </section>

      {/* Other Tools Section */}
      <section className="container mx-auto px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            {t("tools.title")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <Card
                key={tool.key}
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="text-3xl">{tool.icon}</div>
                  <h3 className="font-semibold text-gray-900">
                    {t(`tools.items.${tool.key}.name`)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {t(`tools.items.${tool.key}.desc`)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("faq.title")}
          </h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i} className="p-6">
                <h3 className="font-semibold text-lg mb-2">
                  {t(`faq.items.q${i}.question`)}
                </h3>
                <p className="text-gray-600">
                  {t(`faq.items.q${i}.answer`)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">
              {t("cta.title")}
            </h2>
            <p className="text-xl text-blue-100">
              {t("cta.subtitle")}
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              {t("cta.button")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

