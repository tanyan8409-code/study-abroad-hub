-- Migration: Add tags column to universities table
-- Date: 2025-05-08
-- Description: Adds a tags TEXT[] column to support region-based filtering (e.g. ivy_league tag)

ALTER TABLE universities ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}';
CREATE INDEX IF NOT EXISTS idx_universities_tags ON universities USING GIN (tags);