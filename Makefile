.PHONY: help install dev build worker-dev worker-deploy clean

.DEFAULT_GOAL := help

BLUE := \033[0;34m
GREEN := \033[0;32m
NC := \033[0m

help: ## Show this help message
	@echo "$(BLUE)Hajree - Available Commands$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(GREEN)%-20s$(NC) %s\n", $$1, $$2}'

install: ## Install frontend dependencies
	@echo "$(BLUE)Installing frontend dependencies...$(NC)"
	cd frontend && npm install
	@echo "$(GREEN)✓ Dependencies installed$(NC)"

dev: ## Run Next.js dev server
	@echo "$(BLUE)Starting Next.js dev server...$(NC)"
	cd frontend && npm run dev

build: ## Build Next.js static export for Cloudflare Pages
	@echo "$(BLUE)Building Next.js production export...$(NC)"
	cd frontend && npm run build
	@echo "$(GREEN)✓ Static export generated in frontend/out$(NC)"

worker-dev: ## Run the API worker locally (wrangler dev)
	@echo "$(BLUE)Starting Cloudflare Worker dev server...$(NC)"
	wrangler dev

worker-deploy: ## Deploy the API worker to Cloudflare
	@echo "$(BLUE)Deploying Cloudflare Worker...$(NC)"
	wrangler deploy

clean: ## Clean build artifacts
	@echo "$(BLUE)Cleaning build artifacts...$(NC)"
	rm -rf frontend/.next frontend/out
	@echo "$(GREEN)✓ Clean complete$(NC)"
