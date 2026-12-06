CREATE TYPE "public"."publication_status" AS ENUM('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED');--> statement-breakpoint
CREATE TABLE "documentation_articles" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"category" text NOT NULL,
	"display_order" integer NOT NULL,
	"content_version" integer NOT NULL,
	"publication_status" "publication_status" NOT NULL,
	"content_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "documentation_articles_slug_unique" UNIQUE("slug"),
	CONSTRAINT "article_version" CHECK ("documentation_articles"."content_version">0)
);
--> statement-breakpoint
CREATE TABLE "knowledge_check_attempts" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_id" text NOT NULL,
	"question_id" text NOT NULL,
	"question_version" integer NOT NULL,
	"submitted_answer" jsonb NOT NULL,
	"is_correct" boolean NOT NULL,
	"hint_count" integer DEFAULT 0 NOT NULL,
	"client_request_id" text NOT NULL,
	"attempted_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "attempt_idempotency" UNIQUE("user_id","client_request_id"),
	CONSTRAINT "answer_bounded" CHECK (jsonb_typeof("knowledge_check_attempts"."submitted_answer") in ('string','number','array') and octet_length("knowledge_check_attempts"."submitted_answer"::text)<=4096 and "knowledge_check_attempts"."hint_count" between 0 and 5 and "knowledge_check_attempts"."question_version">0)
);
--> statement-breakpoint
CREATE TABLE "bookmarks" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_id" text,
	"documentation_article_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bookmark_lesson" UNIQUE("user_id","lesson_id"),
	CONSTRAINT "bookmark_article" UNIQUE("user_id","documentation_article_id"),
	CONSTRAINT "bookmark_exact_target" CHECK (("bookmarks"."lesson_id" is null) <> ("bookmarks"."documentation_article_id" is null))
);
--> statement-breakpoint
CREATE TABLE "content_revisions" (
	"id" text PRIMARY KEY NOT NULL,
	"content_type" text NOT NULL,
	"stable_content_id" text NOT NULL,
	"version" integer NOT NULL,
	"content_hash" text NOT NULL,
	"revision_type" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "revision_unique" UNIQUE("content_type","stable_content_id","version","content_hash"),
	CONSTRAINT "revision_type" CHECK ("content_revisions"."revision_type" in ('editorial','minor','major','retirement') and "content_revisions"."version">0)
);
--> statement-breakpoint
CREATE TABLE "lesson_notes" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_id" text NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"body" text NOT NULL,
	"heading_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "note_limits" CHECK (length("lesson_notes"."body") between 1 and 4000 and length("lesson_notes"."title")<=120)
);
--> statement-breakpoint
CREATE TABLE "lesson_prerequisites" (
	"lesson_id" text NOT NULL,
	"prerequisite_lesson_id" text NOT NULL,
	CONSTRAINT "lesson_prerequisites_lesson_id_prerequisite_lesson_id_pk" PRIMARY KEY("lesson_id","prerequisite_lesson_id"),
	CONSTRAINT "lesson_no_self" CHECK ("lesson_prerequisites"."lesson_id"<>"lesson_prerequisites"."prerequisite_lesson_id")
);
--> statement-breakpoint
CREATE TABLE "lesson_progress" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_id" text NOT NULL,
	"status" "progress" DEFAULT 'IN_PROGRESS' NOT NULL,
	"first_opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_accessed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone,
	"last_completed_version" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "progress_user_lesson" UNIQUE("user_id","lesson_id")
);
--> statement-breakpoint
CREATE TABLE "curriculum_lessons" (
	"id" text PRIMARY KEY NOT NULL,
	"module_id" text NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"display_order" integer NOT NULL,
	"difficulty" text NOT NULL,
	"estimated_minutes" integer NOT NULL,
	"content_version" integer NOT NULL,
	"publication_status" "publication_status" NOT NULL,
	"content_hash" text NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lesson_module_slug" UNIQUE("module_id","slug"),
	CONSTRAINT "lesson_positive" CHECK ("curriculum_lessons"."estimated_minutes">0 and "curriculum_lessons"."content_version">0 and "curriculum_lessons"."display_order">0)
);
--> statement-breakpoint
CREATE TABLE "lesson_reading_positions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_id" text NOT NULL,
	"heading_id" text,
	"scroll_position" integer NOT NULL,
	"content_version" integer NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "position_user_lesson" UNIQUE("user_id","lesson_id"),
	CONSTRAINT "position_range" CHECK ("lesson_reading_positions"."scroll_position" between 0 and 100 and "lesson_reading_positions"."content_version">0)
);
--> statement-breakpoint
ALTER TABLE "knowledge_check_attempts" ADD CONSTRAINT "knowledge_check_attempts_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "knowledge_check_attempts" ADD CONSTRAINT "knowledge_check_attempts_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_documentation_article_id_documentation_articles_id_fk" FOREIGN KEY ("documentation_article_id") REFERENCES "public"."documentation_articles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_notes" ADD CONSTRAINT "lesson_notes_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_notes" ADD CONSTRAINT "lesson_notes_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_prerequisites" ADD CONSTRAINT "lesson_prerequisites_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_prerequisites" ADD CONSTRAINT "lesson_prerequisites_prerequisite_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("prerequisite_lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_progress" ADD CONSTRAINT "lesson_progress_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_progress" ADD CONSTRAINT "lesson_progress_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "curriculum_lessons" ADD CONSTRAINT "curriculum_lessons_module_id_curriculum_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."curriculum_modules"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_reading_positions" ADD CONSTRAINT "lesson_reading_positions_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_reading_positions" ADD CONSTRAINT "lesson_reading_positions_lesson_id_curriculum_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."curriculum_lessons"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "attempt_completion" ON "knowledge_check_attempts" USING btree ("user_id","lesson_id","question_id","question_version");--> statement-breakpoint
CREATE INDEX "bookmarks_user_time" ON "bookmarks" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "notes_user_lesson" ON "lesson_notes" USING btree ("user_id","lesson_id");--> statement-breakpoint
CREATE INDEX "progress_recent" ON "lesson_progress" USING btree ("user_id","last_accessed_at");--> statement-breakpoint
CREATE INDEX "lesson_module_status" ON "curriculum_lessons" USING btree ("module_id","publication_status");