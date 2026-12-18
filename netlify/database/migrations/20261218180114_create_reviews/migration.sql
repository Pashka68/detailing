CREATE TABLE "reviews" (
	"id" serial PRIMARY KEY,
	"author_name" text NOT NULL,
	"car_brand" text NOT NULL,
	"rating" integer NOT NULL,
	"body" text NOT NULL,
	"ip_hash" text,
	"is_published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "reviews_created_at_idx" ON "reviews" ("created_at");