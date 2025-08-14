#!/bin/bash

# Kolory dla lepszej czytelności
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Funkcja do logowania
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

success() {
    echo -e "${GREEN}✓${NC} $1"
}

error() {
    echo -e "${RED}✗${NC} $1"
}

warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

info() {
    echo -e "${CYAN}ℹ${NC} $1"
}

# Funkcja do sprawdzania czy komenda się powiodła
check_status() {
    if [ $? -eq 0 ]; then
        success "$1"
    else
        error "$1 - NIEPOWODZENIE"
        exit 1
    fi
}

# Funkcja do sprawdzania zależności
check_dependencies() {
    log "Sprawdzanie zależności systemowych..."
    
    command -v node >/dev/null 2>&1 || { error "Node.js nie jest zainstalowany. Wymagany Node.js >= 18"; exit 1; }
    command -v npm >/dev/null 2>&1 || { error "npm nie jest zainstalowany"; exit 1; }
    
    # Sprawdzenie wersji Node.js
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        error "Wymagany Node.js w wersji >= 18. Aktualna wersja: $(node -v)"
        exit 1
    fi
    
    success "Zależności systemowe sprawdzone"
}

# Funkcja do czyszczenia poprzednich buildów
clean_build() {
    log "Czyszczenie poprzednich buildów..."
    
    # Usuń foldery buildów
    rm -rf dist/
    rm -rf storybook-static/
    rm -rf docs/
    rm -rf coverage/
    rm -rf .nyc_output/
    
    # Wyczyść cache
    npm run build > /dev/null 2>&1 || true
    
    success "Poprzednie buildy wyczyszczone"
}

# Funkcja do instalacji zależności
install_dependencies() {
    log "Instalowanie zależności..."

    # Sprawdź czy node_modules istnieje i czy package-lock.json się zmienił
    if [ ! -d "node_modules" ] || [ "package-lock.json" -nt "node_modules" ]; then
        # Sprawdź czy lockfile jest w sync z package.json
        npm ci 2>/dev/null
        if [ $? -ne 0 ]; then
            warning "npm ci nie powiódł się, lockfile nie jest zsynchronizowany. Uruchamiam npm install..."
            npm install
            check_status "Instalacja zależności (npm install)"
        else
            check_status "Instalacja zależności (npm ci)"
        fi
    else
        info "Zależności już zainstalowane i aktualne"
    fi
}

# Funkcja do lintingu
run_lint() {
    log "Uruchamianie ESLint..."
    
    npm run lint
    if [ $? -eq 0 ]; then
        success "Linting przeszedł bez błędów"
    else
        warning "Linting wykrył problemy"
        read -p "Czy chcesz automatycznie naprawić możliwe do naprawienia błędy? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            npm run lint:fix
            check_status "Automatyczne naprawy lintingu"
        else
            error "Linting nie przeszedł. Napraw błędy przed kontynuowaniem."
            exit 1
        fi
    fi
}

# Funkcja do uruchamiania testów
run_tests() {
    log "Uruchamianie testów..."
    
    # Uruchom testy z coverage
    npm run test -- --coverage
    check_status "Testy jednostkowe"
    
    # Sprawdź czy coverage jest wystarczające (opcjonalnie)
    if [ -f "coverage/coverage-summary.json" ]; then
        info "Raport coverage wygenerowany w folderze coverage/"
    fi
}

# Funkcja do budowania aplikacji
build_app() {
    log "Budowanie aplikacji..."
    
    npm run build
    check_status "Build aplikacji"
    
    if [ -d "dist" ]; then
        DIST_SIZE=$(du -sh dist | cut -f1)
        success "Aplikacja zbudowana. Rozmiar: $DIST_SIZE"
    fi
}

# Funkcja do budowania Storybook
build_storybook() {
    log "Budowanie Storybook..."
    
    npm run build-storybook
    check_status "Build Storybook"
    
    if [ -d "storybook-static" ]; then
        STORYBOOK_SIZE=$(du -sh storybook-static | cut -f1)
        success "Storybook zbudowany. Rozmiar: $STORYBOOK_SIZE"
    fi
}

# Funkcja do generowania dokumentacji
generate_docs() {
    log "Generowanie dokumentacji TypeDoc..."
    
    npm run docs
    check_status "Generowanie dokumentacji"
    
    if [ -d "docs" ]; then
        DOCS_SIZE=$(du -sh docs | cut -f1)
        success "Dokumentacja wygenerowana. Rozmiar: $DOCS_SIZE"
    fi
}

# Funkcja do walidacji buildów
validate_builds() {
    log "Walidacja buildów..."
    
    # Sprawdź czy dist zawiera główne pliki
    if [ ! -f "dist/index.html" ]; then
        error "Brak index.html w dist/"
        exit 1
    fi
    
    # Sprawdź czy są pliki JS i CSS
    if ! ls dist/assets/*.js 1> /dev/null 2>&1; then
        error "Brak plików JavaScript w dist/assets/"
        exit 1
    fi
    
    if ! ls dist/assets/*.css 1> /dev/null 2>&1; then
        warning "Brak plików CSS w dist/assets/ (może być normalne dla niektórych projektów)"
    fi
    
    # Sprawdź Storybook
    if [ -f "storybook-static/index.html" ]; then
        success "Storybook poprawnie zbudowany"
    else
        warning "Brak index.html w storybook-static/"
    fi
    
    # Sprawdź dokumentację
    if [ -f "docs/index.html" ]; then
        success "Dokumentacja poprawnie wygenerowana"
    else
        warning "Brak index.html w docs/"
    fi
}

# Funkcja do generowania raportu
generate_report() {
    log "Generowanie raportu buildowania..."
    
    REPORT_FILE="build-report-$(date +%Y%m%d-%H%M%S).txt"
    
    {
        echo "RAPORT BUILDOWANIA - $(date)"
        echo "=================================="
        echo ""
        echo "PROJEKT: klusa-app"
        echo "NODE VERSION: $(node -v)"
        echo "NPM VERSION: $(npm -v)"
        echo ""
        echo "ROZMIARY BUILDÓW:"
        [ -d "dist" ] && echo "- Aplikacja: $(du -sh dist | cut -f1)"
        [ -d "storybook-static" ] && echo "- Storybook: $(du -sh storybook-static | cut -f1)"
        [ -d "docs" ] && echo "- Dokumentacja: $(du -sh docs | cut -f1)"
        [ -d "coverage" ] && echo "- Coverage: $(du -sh coverage | cut -f1)"
        echo ""
        echo "LOKALIZACJE:"
        echo "- Aplikacja: ./dist/"
        echo "- Storybook: ./storybook-static/"
        echo "- Dokumentacja: ./docs/"
        [ -d "coverage" ] && echo "- Coverage: ./coverage/"
    } > "$REPORT_FILE"
    
    success "Raport zapisany w: $REPORT_FILE"
}

# Funkcja do wyświetlania pomocy
show_help() {
    echo "Użycie: $0 [OPCJE]"
    echo ""
    echo "Opcje:"
    echo "  -h, --help           Pokaż tę pomoc"
    echo "  -c, --clean          Tylko wyczyść buildy"
    echo "  -t, --test-only      Uruchom tylko testy"
    echo "  -l, --lint-only      Uruchom tylko linting"
    echo "  -a, --app-only       Zbuduj tylko aplikację"
    echo "  -s, --storybook-only Zbuduj tylko Storybook"
    echo "  -d, --docs-only      Wygeneruj tylko dokumentację"
    echo "  --skip-tests         Pomiń testy"
    echo "  --skip-lint          Pomiń linting"
    echo "  --skip-storybook     Pomiń Storybook"
    echo "  --skip-docs          Pomiń dokumentację"
    echo "  --fast               Szybki build (pomija testy i linting)"
    echo ""
}

# Główna funkcja
main() {
    echo -e "${PURPLE}╔══════════════════════════════════════╗${NC}"
    echo -e "${PURPLE}║        KLUSA-APP BUILD SCRIPT        ║${NC}"
    echo -e "${PURPLE}╚══════════════════════════════════════╝${NC}"
    echo ""
    
    START_TIME=$(date +%s)
    
    # Parsowanie argumentów
    CLEAN_ONLY=false
    TEST_ONLY=false
    LINT_ONLY=false
    APP_ONLY=false
    STORYBOOK_ONLY=false
    DOCS_ONLY=false
    SKIP_TESTS=false
    SKIP_LINT=false
    SKIP_STORYBOOK=false
    SKIP_DOCS=false
    FAST_MODE=false
    
    while [[ $# -gt 0 ]]; do
        case $1 in
            -h|--help)
                show_help
                exit 0
                ;;
            -c|--clean)
                CLEAN_ONLY=true
                shift
                ;;
            -t|--test-only)
                TEST_ONLY=true
                shift
                ;;
            -l|--lint-only)
                LINT_ONLY=true
                shift
                ;;
            -a|--app-only)
                APP_ONLY=true
                shift
                ;;
            -s|--storybook-only)
                STORYBOOK_ONLY=true
                shift
                ;;
            -d|--docs-only)
                DOCS_ONLY=true
                shift
                ;;
            --skip-tests)
                SKIP_TESTS=true
                shift
                ;;
            --skip-lint)
                SKIP_LINT=true
                shift
                ;;
            --skip-storybook)
                SKIP_STORYBOOK=true
                shift
                ;;
            --skip-docs)
                SKIP_DOCS=true
                shift
                ;;
            --fast)
                FAST_MODE=true
                SKIP_TESTS=true
                SKIP_LINT=true
                shift
                ;;
            *)
                error "Nieznana opcja: $1"
                show_help
                exit 1
                ;;
        esac
    done
    
    # Sprawdź zależności
    check_dependencies
    
    # Wykonaj operacje na podstawie argumentów
    if [ "$CLEAN_ONLY" = true ]; then
        clean_build
        success "Czyszczenie zakończone"
        exit 0
    fi
    
    if [ "$TEST_ONLY" = true ]; then
        install_dependencies
        run_tests
        exit 0
    fi
    
    if [ "$LINT_ONLY" = true ]; then
        install_dependencies
        run_lint
        exit 0
    fi
    
    if [ "$APP_ONLY" = true ]; then
        install_dependencies
        clean_build
        build_app
        exit 0
    fi
    
    if [ "$STORYBOOK_ONLY" = true ]; then
        install_dependencies
        build_storybook
        exit 0
    fi
    
    if [ "$DOCS_ONLY" = true ]; then
        install_dependencies
        generate_docs
        exit 0
    fi
    
    # Pełny build
    install_dependencies
    clean_build
    
    if [ "$SKIP_LINT" = false ] && [ "$FAST_MODE" = false ]; then
        run_lint
    fi
    
    if [ "$SKIP_TESTS" = false ] && [ "$FAST_MODE" = false ]; then
        run_tests
    fi
    
    build_app
    
    if [ "$SKIP_STORYBOOK" = false ]; then
        build_storybook
    fi
    
    if [ "$SKIP_DOCS" = false ]; then
        generate_docs
    fi
    
    validate_builds
    generate_report
    
    END_TIME=$(date +%s)
    DURATION=$((END_TIME - START_TIME))
    
    echo ""
    echo -e "${GREEN}╔══════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║           BUILD ZAKOŃCZONY           ║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════╝${NC}"
    echo -e "${GREEN}Czas wykonania: ${DURATION}s${NC}"
    echo ""
    echo "Dostępne buildy:"
    [ -d "dist" ] && echo "• Aplikacja: http://localhost:4173 (uruchom: npm run preview)"
    [ -d "storybook-static" ] && echo "• Storybook: ./storybook-static/index.html"
    [ -d "docs" ] && echo "• Dokumentacja: ./docs/index.html"
    [ -d "coverage" ] && echo "• Coverage: ./coverage/index.html"
}

# Obsługa Ctrl+C
trap 'echo -e "\n${RED}Build przerwany przez użytkownika${NC}"; exit 1' INT

# Upewnij się, że jesteśmy w katalogu projektu
if [ ! -f "package.json" ]; then
    error "Nie znaleziono package.json. Upewnij się, że jesteś w katalogu projektu."
    exit 1
fi

# Uruchom główną funkcję
main "$@"